import json
import os
from typing import Any, Dict

from openai import AsyncOpenAI


def _fallback_score() -> Dict[str, int]:
    return {"relevance": 6, "creativity": 6, "clarity": 6, "impact": 6, "total": 24}


async def evaluate_submission(submission_text: str) -> Dict[str, Any]:
    """Evaluates the creative response with deterministic AI scoring."""
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return {
            **_fallback_score(),
            "note": "OPENAI_API_KEY not set. Returned fallback score.",
        }

    client = AsyncOpenAI(api_key=api_key)

    system_prompt = (
        "You are a strict competition judge. Score text on a 0-10 integer scale for: "
        "relevance, creativity, clarity, impact. Return JSON only with keys: "
        "relevance, creativity, clarity, impact, total."
    )
    user_prompt = f"Evaluate this exact 25-word submission:\n{submission_text}"

    try:
        response = await client.responses.create(
            model="gpt-4.1-mini",
            temperature=0,
            input=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
        )
        raw_text = response.output_text.strip()
        score = json.loads(raw_text)
        return {
            "relevance": int(score.get("relevance", 0)),
            "creativity": int(score.get("creativity", 0)),
            "clarity": int(score.get("clarity", 0)),
            "impact": int(score.get("impact", 0)),
            "total": int(score.get("total", 0)),
        }
    except Exception as exc:  # noqa: BLE001 - keep broad for POC resilience
        return {**_fallback_score(), "note": f"Evaluation fallback due to error: {exc}"}

