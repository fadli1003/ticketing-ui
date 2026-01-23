import { defineStore } from 'pinia';
import { axiosInstance } from '@/lib/api';
import router from '@/router';
import type { User, AuthFormType } from '@/type';
import { AxiosError } from 'axios';
import { ref } from 'vue';

export const authMsg = defineStore('auth', {
	state: () => ({
		successMessage: ''
	}),
	actions: {
		setSuccessMessage(msg: string) {
			this.successMessage = msg;
		},
		clearMessage() {
			this.successMessage = '';
		}
	}
});

export const useAuthStore = defineStore('auth', () => {
	const user = ref<User | null>(null);
	const isLoggin = ref<Boolean>(false);
	const msg = ref<string>('');

	const register = async (form: AuthFormType) => {
		try {
			const token: string = await axiosInstance.get('/sanctum/csrf-cookie', {
				baseURL: import.meta.env.VITE_BASE_API
			});
			await axiosInstance.post('register', form);

			const registeredUser = await axiosInstance.get('/user');

			if (token && registeredUser) {
				user.value = registeredUser.data;
				isLoggin.value = true;
			}

			localStorage.setItem('user', registeredUser.data)
			router.push('/');

		} catch (err) {
			if (err instanceof AxiosError && err.response?.status === 422) throw new Error(err?.message);
			
			console.error(err);
		}
	};

	const login = async (form: AuthFormType) => {
		try {
			const token: string = await axiosInstance.get('/sanctum/csrf-cookie', {
				baseURL: import.meta.env.VITE_BASE_URL
			});
			const loggedUser = await axiosInstance.post('/login', form);
			// if (!loggedUser.data) msg.value = "This credentials doesn't match our intance";

			if (token && loggedUser) {
				user.value = loggedUser.data;
				isLoggin.value = true;
			}

			msg.value = `login berhasil ${loggedUser.data.name}`;
			router.push('/');

		} catch (err) {
			if (err instanceof AxiosError) {
				if (err.response?.status === 422) {
					throw new Error(err?.message);
				} else if (err.response?.status === 419) {
					isLoggin.value = true;
					msg.value = 'You already login in.';
					router.push('/');
				}
			}
			console.error(err);
		}
	};

	const getUser = async () => {
		try {
			const response = await axiosInstance.get('/user');
			user.value = response.data;
		} catch (errs) {
			if (errs instanceof AxiosError) {
				msg.value = errs.response?.data || 'Gagal terhubung ke server.';
			} else {
				msg.value = 'Terjadi kesalahan sistem.';
			}
		}
	};

	const logout = async () => {
		try {
			await axiosInstance.post('/logout');

			user.value = null;
			isLoggin.value = false;
			router.push('/');

		} catch (err) {
			console.error(err);
		}
	};

	return { user, isLoggin, msg, register, login, getUser, logout };
});
