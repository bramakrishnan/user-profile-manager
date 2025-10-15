import axios from 'axios';
import { getToken } from './auth';

// Default to the backend port used by the repo (4000). You can override using VITE_API_BASE.
const baseURL = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api/v1';

export const api = axios.create({ baseURL, headers: { 'Content-Type': 'application/json' } });

// Attach Authorization header if token exists
api.interceptors.request.use((config) => {
	try {
		const t = getToken();
		if (t && config && config.headers) {
			(config.headers as any).Authorization = `Bearer ${t}`;
		}
	} catch (e) {
		// noop
	}
	return config;
});

export default api;
