import json
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Dict, List
from uuid import NAMESPACE_DNS, uuid5
from uuid import uuid4

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

from ai_engine import evaluate_submission
from pdf_parser import load_questions_and_prompt
from storage import otp_store, payments, pending_signups, submissions, user_question_sets, verified_sessions

app = FastAPI(title="Competition POC API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

content = load_questions_and_prompt()
LEGACY_QUESTIONS: List[str] = content["questions"]  # type: ignore[assignment]
PROMPT: str = content["prompt"]  # type: ignore[assignment]
USERS_FILE = Path(__file__).with_name("users.json")
FIXED_OTP = "321654"


def load_questions_from_json() -> List[Dict[str, Any]]:
    with open("questions.json", "r", encoding="utf-8") as f:
        data = json.load(f)
    # Ensure structure is a list of MCQ objects with 4 options.
    questions: List[Dict[str, Any]] = []
    for item in data:
        questions.append(
            {
                "id": f"Q{item['id']}",
                "text": item["text"],
                "options": item["options"],
                "correctOption": item["correctOption"],
            }
        )
    return questions


ALL_QUESTIONS: List[Dict[str, Any]] = load_questions_from_json()


def load_users_from_json() -> List[Dict[str, str]]:
    if not USERS_FILE.exists():
        USERS_FILE.write_text("[]", encoding="utf-8")
    with open(USERS_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def save_users_to_json(users_list: List[Dict[str, str]]) -> None:
    with open(USERS_FILE, "w", encoding="utf-8") as f:
        json.dump(users_list, f, indent=2)


def build_user_id(email: str) -> str:
    return str(uuid5(NAMESPACE_DNS, email.lower()))


def count_words(text: str) -> int:
    return len([word for word in text.strip().split() if word])


class SubmitRequest(BaseModel):
    user_id: str = Field(..., min_length=1)
    quiz_answers: Dict[str, str]
    submission_text: str = Field(..., min_length=1)


class PayRequest(BaseModel):
    user_id: str = Field(..., min_length=1)


class EvaluateRequest(BaseModel):
    submission_text: str = Field(..., min_length=1)


class SignupRequest(BaseModel):
    name: str = Field(..., min_length=1)
    email: EmailStr
    password: str = Field(..., min_length=4)


class SigninRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=4)


class VerifyOtpRequest(BaseModel):
    email: EmailStr
    otp: str = Field(..., min_length=6, max_length=6)


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    email: EmailStr
    otp: str = Field(..., min_length=6, max_length=6)
    new_password: str = Field(..., min_length=4)


def generate_otp() -> str:
    return FIXED_OTP


def issue_otp_for_email(email: str, purpose: str) -> None:
    otp = generate_otp()
    otp_store[email] = {
        "otp": otp,
        "expires_at": datetime.utcnow() + timedelta(minutes=10),
        "purpose": purpose,
    }
    # POC behavior: simulated email send via server log.
    print(f"[OTP EMAIL] Sending OTP {otp} to {email} for {purpose}")


def get_user_by_id(user_id: str):
    session = verified_sessions.get(user_id)
    if not session:
        return None
    email = session["email"]
    user = get_user_by_email(email)
    if not user:
        return None
    return {"user_id": user_id, "name": user["name"], "email": user["email"]}


def get_user_by_email(email: str):
    users_list = load_users_from_json()
    email_lower = email.lower()
    for user in users_list:
        if user["email"].lower() == email_lower:
            return user
    return None


@app.get("/health")
async def health_check():
    return {"status": "ok"}


@app.post("/auth/signup")
async def signup(payload: SignupRequest):
    email = payload.email.lower()
    if get_user_by_email(email):
        raise HTTPException(status_code=400, detail="User already exists.")
    pending_signups[email] = {
        "name": payload.name,
        "email": email,
        "password": payload.password,
    }
    issue_otp_for_email(email, "signup")
    return {"message": "Signup successful. OTP sent to email.", "email": email}


@app.post("/auth/signin")
async def signin(payload: SigninRequest):
    email = payload.email.lower()
    user = get_user_by_email(email)
    if not user or user["password"] != payload.password:
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    user_id = build_user_id(email)
    verified_sessions[user_id] = {"email": email}
    return {
        "message": "Signin successful.",
        "user": {"user_id": user_id, "name": user["name"], "email": user["email"]},
    }


@app.post("/auth/verify-otp")
async def verify_otp(payload: VerifyOtpRequest):
    email = payload.email.lower().strip()
    otp_value = payload.otp.strip()
    pending_user = pending_signups.get(email)
    if not pending_user:
        raise HTTPException(status_code=400, detail="No pending signup found for this email.")

    otp_info = otp_store.get(email)
    if not otp_info:
        raise HTTPException(status_code=400, detail="No OTP issued for this email.")
    if otp_info.get("purpose") != "signup":
        raise HTTPException(status_code=400, detail="OTP purpose mismatch.")
    if datetime.utcnow() > otp_info["expires_at"]:
        raise HTTPException(status_code=400, detail="OTP expired.")
    if otp_value != otp_info["otp"]:
        raise HTTPException(status_code=400, detail="Invalid OTP.")

    users_list = load_users_from_json()
    users_list.append(
        {
            "name": pending_user["name"],
            "email": pending_user["email"],
            "password": pending_user["password"],
        }
    )
    save_users_to_json(users_list)

    user_id = build_user_id(email)
    verified_sessions[user_id] = {"email": email}
    otp_store.pop(email, None)
    pending_signups.pop(email, None)
    return {
        "message": "Email verified successfully.",
        "user": {"user_id": user_id, "name": pending_user["name"], "email": pending_user["email"]},
    }


@app.post("/auth/forgot-password")
async def forgot_password(payload: ForgotPasswordRequest):
    user = get_user_by_email(payload.email.lower())
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")
    issue_otp_for_email(payload.email.lower(), "forgot_password")
    return {"message": "Password reset OTP sent to email.", "email": payload.email.lower()}


@app.post("/auth/reset-password")
async def reset_password(payload: ResetPasswordRequest):
    email = payload.email.lower().strip()
    otp_value = payload.otp.strip()
    users_list = load_users_from_json()
    user_index = next((i for i, u in enumerate(users_list) if u["email"].lower() == email), -1)
    if user_index == -1:
        raise HTTPException(status_code=404, detail="User not found.")

    otp_info = otp_store.get(email)
    if not otp_info:
        raise HTTPException(status_code=400, detail="No OTP issued for this email.")
    if otp_info.get("purpose") != "forgot_password":
        raise HTTPException(status_code=400, detail="OTP purpose mismatch.")
    if datetime.utcnow() > otp_info["expires_at"]:
        raise HTTPException(status_code=400, detail="OTP expired.")
    if otp_value != otp_info["otp"]:
        raise HTTPException(status_code=400, detail="Invalid OTP.")

    users_list[user_index]["password"] = payload.new_password
    save_users_to_json(users_list)
    otp_store.pop(email, None)
    return {"message": "Password reset successful."}


@app.get("/questions")
async def get_questions(user_id: str):
    user = get_user_by_id(user_id)
    if not user:
        raise HTTPException(status_code=401, detail="User must be verified to get questions.")

    # Return same 10 questions for the user during the session
    if user_id in user_question_sets:
        selection = user_question_sets[user_id]
    else:
        if len(ALL_QUESTIONS) < 10:
            raise HTTPException(status_code=500, detail="Not enough questions available.")
        selection = random.sample(ALL_QUESTIONS, 10)
        user_question_sets[user_id] = selection

    return {
        "count": len(selection),
        "questions": selection,
        "prompt": PROMPT,
    }


@app.post("/submit")
async def submit_answers(payload: SubmitRequest):
    user = get_user_by_id(payload.user_id)
    if not user:
        raise HTTPException(status_code=401, detail="User must be verified before submitting.")

    selection = user_question_sets.get(payload.user_id)
    if not selection:
        raise HTTPException(status_code=400, detail="No question set found for user. Fetch /questions first.")
    if len(payload.quiz_answers) != len(selection):
        raise HTTPException(status_code=400, detail=f"All {len(selection)} quiz answers are required.")
    for question in selection:
        qid = question["id"]
        selected = payload.quiz_answers.get(qid)
        if not selected:
            raise HTTPException(status_code=400, detail=f"Missing answer for {qid}.")
        if selected != question["correctOption"]:
            raise HTTPException(status_code=400, detail="All quiz answers must be correct to continue.")

    word_count = count_words(payload.submission_text)
    if word_count != 25:
        raise HTTPException(status_code=400, detail="Creative submission must be exactly 25 words.")

    submission_id = str(uuid4())
    submissions.append(
        {
            "submission_id": submission_id,
            "user_id": payload.user_id,
            "quiz_answers": payload.quiz_answers,
            "submission_text": payload.submission_text,
            "created_at": datetime.utcnow().isoformat(),
        }
    )
    return {"message": "Submission saved", "submission_id": submission_id}


@app.post("/pay")
async def pay(payload: PayRequest):
    user = get_user_by_id(payload.user_id)
    if not user:
        raise HTTPException(status_code=401, detail="User must be verified before payment.")

    payments.append(
        {
            "payment_id": str(uuid4()),
            "user_id": payload.user_id,
            "status": "success",
            "created_at": datetime.utcnow().isoformat(),
        }
    )
    return {"status": "success", "message": "Dummy payment completed"}


@app.post("/evaluate")
async def evaluate(payload: EvaluateRequest):
    word_count = count_words(payload.submission_text)
    if word_count != 25:
        raise HTTPException(status_code=400, detail="Submission must be exactly 25 words.")

    score = await evaluate_submission(payload.submission_text)
    return {"score": score}

