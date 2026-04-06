import axios from "axios";

export const analyzeTextAI = async (text) => {
  return axios.post("http://localhost:5000/api/ai/analyze", { text });
};
