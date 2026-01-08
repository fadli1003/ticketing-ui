import axios from 'axios';

axios.defaults.headers.common['Accept'] = 'application/json';
export const axiosInstance = axios.create({
	baseURL: 'http://localhost:8000/api',
	withCredentials: true,
	withXSRFToken: true,
	
});
