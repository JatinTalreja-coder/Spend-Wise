import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

function getErrorMessage(error) {
  return error.response?.data?.message || "Could not reach the SpendWise API. Check that the backend is running.";
}

export async function fetchTransactions() {
  try {
    const response = await api.get("/transactions");
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

export async function saveTransaction(transaction, id) {
  try {
    const response = id
      ? await api.put(`/transactions/${id}`, transaction)
      : await api.post("/transactions", transaction);
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

export async function deleteTransaction(id) {
  try {
    await api.delete(`/transactions/${id}`);
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}
