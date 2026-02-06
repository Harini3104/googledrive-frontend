import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // offline backend
});

export default api;
