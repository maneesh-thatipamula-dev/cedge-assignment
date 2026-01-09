import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiCall = async <T>(
  endpoint: string,
  options?: {
    method?: string;
    body?: string;
    headers?: Record<string, string>;
  }
): Promise<T> => {
  const response = await api.request<T>({
    url: endpoint,
    method: options?.method || "GET",
    data: options?.body ? JSON.parse(options.body) : undefined,
    headers: options?.headers,
  });

  return response.data;
};

export default apiCall;
