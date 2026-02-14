import { token, logout } from '$lib/stores/auth';
import { goto } from '$app/navigation';
import { browser } from '$app/environment';
import { get } from 'svelte/store';

const API_BASE = import.meta.env.VITE_API_BASE_URL;

//interfaces
interface ApiResponse {
  data?: any;
  type?: 'success' | 'error';
  message: string;
  token?: string;
  valid?: boolean;
}

// request model
export async function apiRequest(
  endpoint: string,
  method: 'POST' | 'GET' = 'POST',
  body?: object
): Promise<ApiResponse> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  // token into header
  const authToken = get(token);
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  // call
  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  // error status responses
  if (response.status === 401) {
    logout();
    if (browser) {
      goto('/login');
    }
    return {
      type: 'error',
      message: 'Session expired. Please sign in again.',
    };
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    return {
      type: 'error',
      message: errorData.message || `Request failed with status ${response.status}`,
    };
  }

  return response.json();
}