import axios from "axios";

// ==============================================
// Base API (JSON)
// ==============================================
export const baseAPI = axios.create({
    baseURL: import.meta.env.VITE_REACT_APP_API_URL
})