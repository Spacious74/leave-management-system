import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:4000/lms/api/v1", // backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default http;
