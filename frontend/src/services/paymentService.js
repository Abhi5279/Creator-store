import api from "./api";

export const createOrderAPI = (amount, token) =>
  api.post(
    "/payments/create-order",
    { amount },
    { headers: { Authorization: `Bearer ${token}` } }
  );

export const verifyPaymentAPI = (paymentData) =>
  api.post("/payments/verify", paymentData);
