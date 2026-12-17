
import axios from "axios";

const API_URL = "http://localhost:5000/api/mcq";

export const generateMCQs = async (prompt) => {
  const response = await axios.post(`${API_URL}/generate`, {
    prompt,
  });

  return response.data;
};

export const submitMCQs = async (examId, answers) => {
  const response = await axios.post(`${API_URL}/submit`, {
    examId,
    answers,
  });

  return response.data;
};
