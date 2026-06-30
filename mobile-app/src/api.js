import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const BASE_URL = 'http://10.0.2.2:3000';

const api = axios.create({ baseURL: BASE_URL, timeout: 6000 });

api.interceptors.request.use(async (config) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    if (token) config.headers = { ...config.headers, Authorization: `Bearer ${token}` };
  } catch (e) {
    // ignore
  }
  return config;
});

export async function fetchItems() {
  const res = await api.get('/items');
  return res.data;
}

export async function login(credentials) {
  const res = await api.post('/auth/login', credentials);
  const { token } = res.data || {};
  if (token) await AsyncStorage.setItem('authToken', token);
  return res.data;
}

export async function logout() {
  await AsyncStorage.removeItem('authToken');
}

export default { BASE_URL, fetchItems, login, logout };
