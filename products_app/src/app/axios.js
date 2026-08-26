import axios from "axios";

export const API_BASE_URL = "http://localhost:5066";

const api = axios.create({
    baseURL: `${API_BASE_URL}/api`
});

export default api;