import type { AxiosInstance } from "axios";
import axios from "axios";

const local: string = "http://localhost:8080";
// const local = "http://localhost:8184";
const production1: string | undefined = import.meta.env.VITE_PROD_API;

let api_url: string = "";
const mode: string | undefined = import.meta.env.VITE_MODE;

if (mode === "prod" && production1) {
  api_url = production1;
} else {
  api_url = local;
}

const api: AxiosInstance = axios.create({
  baseURL: `${api_url}`,
  withCredentials: true,
});

export default api;
