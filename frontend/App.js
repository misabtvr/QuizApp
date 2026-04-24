import React, { useState } from "react";
import { Alert, Platform, SafeAreaView, StyleSheet, Text, View } from "react-native";
import HomeScreen from "./screens/HomeScreen";
import EliminationScreen from "./screens/EliminationScreen";
import ForgotPasswordScreen from "./screens/ForgotPasswordScreen";
import OtpVerifyScreen from "./screens/OtpVerifyScreen";
import PaymentScreen from "./screens/PaymentScreen";
import QuizScreen from "./screens/QuizScreen";
import ResultScreen from "./screens/ResultScreen";
import SignInScreen from "./screens/SignInScreen";
import SignUpScreen from "./screens/SignUpScreen";
import SubmissionScreen from "./screens/SubmissionScreen";
import {
  evaluateSubmission,
  fetchQuestions,
  forgotPassword,
  payNow,
  resetPassword,
  signin,
  signup,
  submitCompetition,
  verifyOtp,
} from "./services/api";

const Screen = {
  SIGNUP: "SIGNUP",
  SIGNIN: "SIGNIN",
  FORGOT_PASSWORD: "FORGOT_PASSWORD",
  OTP: "OTP",
  HOME: "HOME",
  QUIZ: "QUIZ",
  ELIMINATED: "ELIMINATED",
  SUBMISSION: "SUBMISSION",
  PAYMENT: "PAYMENT",
  RESULT: "RESULT",
};

export default function App() {
  const [screen, setScreen] = useState(Screen.HOME);
  const [questions, setQuestions] = useState([]);
  const [prompt, setPrompt] = useState("In exactly 25 words, tell us why you should win this prize.");
  const [answers, setAnswers] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [creativeText, setCreativeText] = useState("");
  const [score, setScore] = useState(null);
  const [emailForOtp, setEmailForOtp] = useState("");
  const [user, setUser] = useState(null);
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const [loadingPay, setLoadingPay] = useState(false);

  const handleSignup = async (payload) => {
    try {
      const response = await signup(payload);
      setEmailForOtp(response.email);
      Alert.alert("OTP Sent", "OTP has been sent to your email. Check backend logs in this POC.");
      setScreen(Screen.OTP);
    } catch (error) {
      Alert.alert("Signup Error", error?.response?.data?.detail || "Failed to sign up.");
    }
  };

  const handleSignin = async (payload) => {
    try {
      const response = await signin(payload);
      setUser(response.user);
      setScreen(Screen.HOME);
    } catch (error) {
      Alert.alert("Signin Error", error?.response?.data?.detail || "Failed to sign in.");
    }
  };

  const handleVerifyOtp = async (payload) => {
    try {
      const response = await verifyOtp(payload);
      setUser(response.user);
      setScreen(Screen.HOME);
    } catch (error) {
      Alert.alert("OTP Error", error?.response?.data?.detail || "Failed to verify OTP.");
    }
  };

  const handleForgotPassword = async (payload) => {
    try {
      await forgotPassword(payload);
      Alert.alert("OTP Sent", "Password reset OTP sent to your email. Check backend logs.");
    } catch (error) {
      Alert.alert("Forgot Password Error", error?.response?.data?.detail || "Failed to send OTP.");
    }
  };

  const handleResetPassword = async (payload) => {
    try {
      await resetPassword(payload);
      Alert.alert("Success", "Password reset successful. Please sign in.");
      setScreen(Screen.SIGNIN);
    } catch (error) {
      Alert.alert("Reset Error", error?.response?.data?.detail || "Failed to reset password.");
    }
  };

  const startCompetition = async () => {
    if (!user?.user_id) {
      Alert.alert("Sign In Required", "Please sign up or sign in before entering the competition.");
      setScreen(Screen.SIGNUP);
      return;
    }

    try {
      setLoadingQuestions(true);
      const data = await fetchQuestions(user.user_id);
      setQuestions(data.questions || []);
      setPrompt(data.prompt || prompt);
      setAnswers({});
      setSelectedOption("");
      setCurrentQuestionIndex(0);
      setScreen(Screen.QUIZ);
    } catch (error) {
      Alert.alert("Error", error?.response?.data?.detail || "Failed to load questions.");
    } finally {
      setLoadingQuestions(false);
    }
  };

  const nextQuestion = () => {
    const question = questions[currentQuestionIndex];
    if (!question || !selectedOption) {
      return;
    }
    if (selectedOption !== question.correctOption) {
      setScreen(Screen.ELIMINATED);
      return;
    }
    setAnswers((prev) => ({ ...prev, [question.id]: selectedOption }));
    setSelectedOption("");
    if (currentQuestionIndex === questions.length - 1) {
      setScreen(Screen.SUBMISSION);
      return;
    }
    setCurrentQuestionIndex((prev) => prev + 1);
  };

  const submitAndProceedPayment = async () => {
    try {
      await submitCompetition({
        user_id: user.user_id,
        quiz_answers: answers,
        submission_text: creativeText,
      });
      setScreen(Screen.PAYMENT);
    } catch (error) {
      Alert.alert("Submission Error", error?.response?.data?.detail || "Failed to submit competition data.");
    }
  };

  const payAndEvaluate = async () => {
    try {
      setLoadingPay(true);
      await payNow({ user_id: user.user_id });
      const evaluation = await evaluateSubmission({ submission_text: creativeText });
      setScore(evaluation.score);
      setScreen(Screen.RESULT);
    } catch (error) {
      Alert.alert("Payment/Evaluation Error", error?.response?.data?.detail || "Failed to process payment or evaluation.");
    } finally {
      setLoadingPay(false);
    }
  };

  const restart = () => {
    setScreen(Screen.HOME);
    setQuestions([]);
    setAnswers({});
    setCurrentQuestionIndex(0);
    setSelectedOption("");
    setCreativeText("");
    setScore(null);
  };

  const handleLogout = () => {
    setUser(null);
    setEmailForOtp("");
    setQuestions([]);
    setAnswers({});
    setCurrentQuestionIndex(0);
    setSelectedOption("");
    setCreativeText("");
    setScore(null);
    setScreen(Screen.HOME);
  };

  const screenContent = (
    <SafeAreaView style={styles.container}>
      {screen === Screen.SIGNUP && <SignUpScreen onSignup={handleSignup} onGoSignin={() => setScreen(Screen.SIGNIN)} />}
      {screen === Screen.SIGNIN && (
        <SignInScreen
          onSignin={handleSignin}
          onGoSignup={() => setScreen(Screen.SIGNUP)}
          onForgotPassword={() => setScreen(Screen.FORGOT_PASSWORD)}
        />
      )}
      {screen === Screen.FORGOT_PASSWORD && (
        <ForgotPasswordScreen
          onSendOtp={handleForgotPassword}
          onResetPassword={handleResetPassword}
          onBackToSignin={() => setScreen(Screen.SIGNIN)}
        />
      )}
      {screen === Screen.OTP && <OtpVerifyScreen email={emailForOtp} onVerify={handleVerifyOtp} />}
      {screen === Screen.HOME && (
        <HomeScreen
          user={user}
          onStart={startCompetition}
          onGoSignin={() => setScreen(Screen.SIGNIN)}
          onGoSignup={() => setScreen(Screen.SIGNUP)}
          onLogout={handleLogout}
        />
      )}
      {screen === Screen.QUIZ && (
        <QuizScreen
          questions={questions}
          currentQuestionIndex={currentQuestionIndex}
          selectedOption={selectedOption}
          loading={loadingQuestions}
          onSelectOption={setSelectedOption}
          onNext={nextQuestion}
        />
      )}
      {screen === Screen.ELIMINATED && <EliminationScreen onHome={() => setScreen(Screen.HOME)} onLogout={handleLogout} />}
      {screen === Screen.SUBMISSION && (
        <SubmissionScreen
          prompt={prompt}
          value={creativeText}
          onChange={setCreativeText}
          onSubmit={submitAndProceedPayment}
        />
      )}
      {screen === Screen.PAYMENT && <PaymentScreen loading={loadingPay} onPay={payAndEvaluate} />}
      {screen === Screen.RESULT && <ResultScreen score={score} onRestart={restart} />}
    </SafeAreaView>
  );

  if (Platform.OS !== "web") {
    return screenContent;
  }

  return (
    <View style={styles.webBackdrop}>
      <View style={styles.phoneShell}>
        <View style={styles.notch} />
        <Text style={styles.timeText}>9:41</Text>
        <View style={styles.phoneScreen}>{screenContent}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#021742" },
  webBackdrop: {
    flex: 1,
    backgroundColor: "#d6dbeb",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  phoneShell: {
    width: 430,
    height: 860,
    backgroundColor: "#050b2f",
    borderRadius: 52,
    borderWidth: 6,
    borderColor: "#111942",
    padding: 14,
    shadowColor: "#1b2a67",
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    position: "relative",
  },
  phoneScreen: {
    flex: 1,
    overflow: "hidden",
    borderRadius: 40,
    marginTop: 16,
    backgroundColor: "#021742",
  },
  notch: {
    position: "absolute",
    top: 8,
    alignSelf: "center",
    width: 150,
    height: 24,
    borderRadius: 14,
    backgroundColor: "#070d29",
    zIndex: 2,
  },
  timeText: {
    position: "absolute",
    top: 11,
    left: 30,
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    zIndex: 2,
  },
});
