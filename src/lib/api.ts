import axios from 'axios';

axios.defaults.headers.common['Accept'] = 'application/json';

export const axiosInstance = axios.create({
	baseURL: `${import.meta.env.VITE_BASE_URL}/api`,
	withCredentials: true,
	withXSRFToken: true,
});
