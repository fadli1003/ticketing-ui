import axios from 'axios';

export const axiosInstance = axios.create({
	withCredentials: true,
	withXSRFToken: true,
	baseURL: 'http://localhost:8000',
});
