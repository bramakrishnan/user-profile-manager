export const getToken = () => localStorage.getItem('token');
export const setToken = (t: string) => localStorage.setItem('token', t);
export const clearToken = () => localStorage.removeItem('token');

// provide legacy short names expected by AuthProvider
export const auth = {
	get: getToken,
	set: setToken,
	clear: clearToken,
};

// also keep direct named exports for callers
export default auth;
