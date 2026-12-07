import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api

/** Extracts the backend's error message from an axios error, falling back to `fallback`. */
export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const message = (error.response?.data as { message?: unknown } | undefined)?.message
    if (Array.isArray(message)) return String(message[0] ?? fallback)
    if (typeof message === 'string' && message) return message
  }
  return fallback
}
