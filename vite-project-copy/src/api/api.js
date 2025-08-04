const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function apiRequest(path, { method = "GET", body, token, headers = {}, formData } = {}) {
  const url = `${API_BASE}${path}`;
  let options = { method, headers: { ...headers } };

  if (token) options.headers.Authorization = `Bearer ${token}`;

  if (formData) {
    options.body = formData;
    // Don't set Content-Type for FormData
  } else if (body) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  const res = await fetch(url, options);
  if (!res.ok) throw new Error((await res.json()).error || "API Error");
  return res.json();
}