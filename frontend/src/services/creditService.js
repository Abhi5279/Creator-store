import api from "./api";

export const addCreditsAPI = (credits, token) =>
  api.post(
    "/credits/add",
    { credits },
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );
