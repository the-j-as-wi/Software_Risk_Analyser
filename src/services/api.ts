
import axios from "axios";

const api = axios.create({
  baseURL: "https://hyperenthusiastic-karoline-nonpersisting.ngrok-free.dev",
  timeout: 60000,
});

export default api;