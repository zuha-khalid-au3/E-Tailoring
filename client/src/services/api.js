
import axios from 'axios';

const baseURL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000';
export const api = axios.create({ baseURL, timeout: 10000, headers: { 'Content-Type': 'application/json' } });

export async function register(email, password) {
  const { data } = await api.post('/api/auth/register', { email, password });
  return data;
}

export async function login(email, password) {
  const { data } = await api.post('/api/auth/login', { email, password });
  return data;
}

export async function saveMeasurementProfile(token, profile) {
  const { data } = await api.post('/api/measurements', profile, { headers: { Authorization: `Bearer ${token}` } });
  return data;
}

export async function createOrder(token, order) {
  const { data } = await api.post('/api/orders', order, { headers: { Authorization: `Bearer ${token}` } });
  return data;
}
