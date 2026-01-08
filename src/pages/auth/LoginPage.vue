<script setup lang="ts">
import axios from 'axios';
import router from '@/router';
import { reactive, ref } from 'vue';
import { axiosInstance } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';
import { useRoute } from 'vue-router';

interface LoginForm {
	email: string;
	password: string;
}
interface ValidationError {
	message: string;
	errors?: Record<string, string[]>;
}


const errs = ref<ValidationError | null>(null);
const isLoading = ref();
const authStore = useAuthStore();
const message = ref('')
const route = useRoute()

const form = reactive<LoginForm>({
	email: '',
	password: '',
});

const login = async (formData: LoginForm) => {
	errs.value = null;
	isLoading.value = true;

	const token:string = await axiosInstance.get('/sanctum/csrf-cookie', {
		baseURL: 'http://localhost:8000',
	});
	try {
		await axiosInstance.post('/login', formData);
		localStorage.setItem('token', token)
		
		const response = await axiosInstance.get('/user')		
		localStorage.setItem('user', response.data.email)
		authStore.setSuccessMessage(`Login Berhasil! Selamat datang kembali ${response.data.name}`);
		
		const target = route.query.redirect || '/';
		const redirectPath = Array.isArray(target) ? target[0] : target;
		router.push(redirectPath || '/')
	} catch (error) {
		console.error(error);
		if (axios.isAxiosError(error)) {
			// Sekarang TS tahu 'error' punya properti .response
			errs.value = error.response?.data || { message: 'Gagal terhubung ke server.' };
		} else {
			errs.value = { message: 'Terjadi kesalahan sistem.' };
		}
	} finally {
		isLoading.value = false;
	}
};

if(authStore.successMessage){
	message.value = authStore.successMessage
	setTimeout(() => authStore.clearMessage(), 5000)
}

</script>
<template>
	<div
		v-if="errs?.errors"
		class="fixed top-7 right-5 flex flex-col gap-2"
	>
		<span
			v-for="(messages, field) in errs.errors"
			:key="field"
			class="px-5 py-2 bg-red-500/20 text-sm rounded-full shadow-md"
		>
			{{ messages[0] }}
		</span>
	</div>
	<main class="flex h-screen items-center justify-center bg-neutral-200">
		<RouterLink
			to="/"
			class="fixed top-5 left-5 underline text-blue-500"
		>
			Back home
		</RouterLink>
		<form
			@submit.prevent="login(form)"
			class="flex flex-col gap-3 p-10 rounded-lg shadow-lg shadow-black/10 w-[clamp(320px,400px,500px)] bg-neutral-100"
		>
			<h3 class="text-center text-2xl font-semibold leading-6">Login</h3>
			<div class="flex flex-col gap-1">
				<label for="email">Email</label>
				<input
					name="email"
					id="email"
					v-model="form.email"
					type="email"
					placeholder="e.g: sianu@example.com"
					class="border border-neutral-400 rounded-sm py-1.5 px-3 text-sm focus:ring-0 focus:outline"
				/>
			</div>
			<div class="flex flex-col gap-1">
				<label for="password">Password</label>
				<input
					name="password"
					id="password"
					v-model="form.password"
					type="password"
					placeholder="your password..."
					autocomplete="off"
					class="border border-neutral-400 rounded-sm py-1.5 px-3 text-sm focus:ring-0 focus:outline"
				/>
			</div>

			<button
				type="submit"
				:disabled="isLoading"
				class="py-1.75 rounded-md bg-yellow-300 hover:bg-amber-300 duration-300 cursor-pointer text-neutral-800 mt-3 shadow-[0px_2px_6px] shadow-yellow-800/40"
			>
				{{ isLoading ? 'Loggin In...' : 'Login' }}
			</button>
			<span class="mt-2 text-sm text-center">Don't have account yet? <RouterLink to="/register" class="text-blue-500 underline">Register</RouterLink></span>			
		</form>
	</main>
</template>
