import { defineStore } from 'pinia';
import { axiosInstance } from '@/lib/api';
import router from '@/router';
import { ref } from 'vue';
import { AxiosError } from 'axios';
import type { User, AuthFormType } from '@/type';
import type { FormKitNode } from '@formkit/core';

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

const useAuthStore = defineStore('auth', () => {
	const user = ref<User | null>(null);
	const isLoggin = ref<Boolean>(false);
	const msg = ref<string>('');
	const isLoading = ref<boolean>(false)

	const register = async (form: AuthFormType) => {
		isLoading.value = true
		try {
			await axiosInstance.get('/sanctum/csrf-cookie', {
				baseURL: import.meta.env.VITE_BASE_API
			});
			await axiosInstance.post('register', form);
			const registeredUser = await axiosInstance.get('/user');

			user.value = registeredUser.data;
			isLoggin.value = true;

			localStorage.setItem('user', registeredUser.data)
			router.push('/');

		} catch (err) {
			isLoading.value = false
			if (err instanceof AxiosError && err.response?.status === 422) throw new Error(err?.message);
			
			console.error(err);
		} finally {
			isLoading.value = false
		}
	};

	const login = async (form: AuthFormType, node?: FormKitNode) => {
		isLoading.value = true
		try {
			await axiosInstance.get('/sanctum/csrf-cookie', {
				baseURL: import.meta.env.VITE_BASE_URL
			});
			await axiosInstance.post('/login', form);
			const loggedUser = await axiosInstance.get('/user')

			const userData = {
				role: loggedUser.data.role,
				name: loggedUser.data.name
			}
			user.value = userData;
			isLoggin.value = true;

			msg.value = `login berhasil ${loggedUser.data.name}`;
			router.push('/');

		} catch (err) {
			isLoading.value = false
			if (err instanceof AxiosError) {
				if (err.response?.status === 422) {
					node?.setErrors([], err.response?.data.errors)
					throw new Error(err?.message);
				} else if (err.response?.status === 419) {
					isLoggin.value = true;
					msg.value = 'You already login in.';
					router.push('/');
				}
			}
			console.error(err);
		}finally{
			isLoading.value = false
		}
	};

	const getUser = async () => {
		isLoading.value = true
		try {
			const response = await axiosInstance.get('/user');
			user.value = response.data;
		} catch (errs) {
			isLoading.value = false
			if (errs instanceof AxiosError) {
				msg.value = errs.response?.data || 'Gagal terhubung ke server.';
			} else {
				msg.value = 'Terjadi kesalahan sistem.';
			}
		}finally{
			isLoading.value = true
		}
	};

	const logout = async () => {
		isLoading.value = true
		try {
			await axiosInstance.post('/logout');

			user.value = null;
			isLoggin.value = false;
			isLoading.value = true
			router.push('/');

		} catch (err) {
			isLoading.value = false
			console.error(err);
		}
	};

	return { user, isLoggin, msg, isLoading, register, login, getUser, logout };
}, { persist: true });

export default useAuthStore