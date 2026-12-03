
import axios from "axios";

const api = axios.create({
  baseURL: "https://hyperenthusiastic-karoline-nonpersisting.ngrok-free.dev",
  timeout: 60000,
  headers: {
    "ngrok-skip-browser-warning": "true",
  },
});

export default api;
