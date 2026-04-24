import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const fetchQuestions = async (userId) => {
  const response = await api.get("/questions", { params: { user_id: userId } });
  return response.data;
};

export const signup = async (payload) => {
  const response = await api.post("/auth/signup", payload);
  return response.data;
};

export const signin = async (payload) => {
  const response = await api.post("/auth/signin", payload);
  return response.data;
};

export const verifyOtp = async (payload) => {
  const response = await api.post("/auth/verify-otp", payload);
  return response.data;
};

export const forgotPassword = async (payload) => {
  const response = await api.post("/auth/forgot-password", payload);
  return response.data;
};

export const resetPassword = async (payload) => {
  const response = await api.post("/auth/reset-password", payload);
  return response.data;
};

export const submitCompetition = async (payload) => {
  const response = await api.post("/submit", payload);
  return response.data;
};

export const payNow = async (payload) => {
  const response = await api.post("/pay", payload);
  return response.data;
};

export const evaluateSubmission = async (payload) => {
  const response = await api.post("/evaluate", payload);
  return response.data;
};

export default api;
