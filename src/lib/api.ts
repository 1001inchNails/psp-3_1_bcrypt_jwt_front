import { token } from '$lib/stores/auth';
import { get } from 'svelte/store';

const API_BASE = import.meta.env.VITE_API_BASE_URL;

//interfaces
interface ApiResponse {
  type?: 'success' | 'error';
  message: string;
  token?: string;
}

// request function
export async function apiRequest(
  endpoint: string,
  method: 'POST' | 'GET' = 'POST',
  body?: object
): Promise<ApiResponse> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  // token authentication
  const authToken = get(token);
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    return {
      type: 'error',
      message: errorData.message || `Request failed with status ${response.status}`,
    };
  }

  return response.json();
}