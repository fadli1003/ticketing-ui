<script setup lang="ts">
import { axiosInstance } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';
import { AxiosError } from 'axios';
import { Loader } from 'lucide-vue-next';
import { reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

interface RegisterForm {
	name: string;
	email: string;
	password: string;
	password_confirmation: string;
}

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore()
const err = ref();
const isLoading = ref(false);

const form = reactive<RegisterForm>({
	name: '',
	email: '',
	password: '',
	password_confirmation: '',
});

const register = async (form: RegisterForm) => {
	err.value = null;
	isLoading.value = true;

	const token:string = await axiosInstance.get('/sanctum/csrf-cookie', {
		baseURL: 'http://localhost:8000',
	});
	try {
		await axiosInstance.post('/register', form);
		
		localStorage.setItem('token', token);

		const response = await axiosInstance.get('/user');
		localStorage.setItem('user', response.data.email);
		authStore.setSuccessMessage(`Login Berhasil! Selamat datang kembali ${response.data.name}`);

		const target = route.query.redirect || '/';
		const redirectPath = Array.isArray(target) ? target[0] : target;
		router.push(redirectPath || '/');
	} catch (error) {
		console.error(error);
		if (error instanceof AxiosError && error.response?.status === 422) {
			err.value = error.response.data.errors;
		} else {
			err.value = 'Something is wrong, please try again.';
		}
	} finally {
		isLoading.value = false;
	}
};

</script>
<template>
	<!-- <div class="fixed top-7 right-5 flex flex-col gap-2 max-sm:text-xs max-md:text-sm">
		<span
			v-if="err"
			v-for="e in err"
			class="px-5 py-1.75 bg-black/10 text-sm text-red-500 focus:ring-0 focus:outline rounded-full"
		>
			{{ e[0] }}	
		</span>
	</div> -->
	<main class="flex h-screen items-center justify-center bg-yellow-200">
		<RouterLink
			to="/"
			class="fixed top-5 left-5 underline text-blue-500"
			>Back home</RouterLink
		>

		<form
			@submit.prevent="register(form)"
			class="flex flex-col gap-4 p-10 rounded-lg shadow-lg shadow-black/10 w-[clamp(320px,400px,500px)] bg-neutral-100"
		>
			<h3 class="text-center text-2xl font-semibold leading-6">Register</h3>
			<div class="flex flex-col gap-1 relative">
				<label for="name">Name</label>
				<input
					name="name"
					id="name"
					v-model="form.name"
					type="text"
					placeholder="e.g: john doe"
					class="border border-neutral-400 rounded-sm py-1.5 px-3 text-sm focus:ring-0 focus:outline"
				/>
				<span
					v-if="err?.name"
					v-for="name in err.name"
					:key="name"
					class="absolute -bottom-4.5 text-center w-full text-xs text-red-500"
					>{{ name }}</span
				>
			</div>
			<div class="flex flex-col gap-1 relative">
				<label for="email">Email</label>
				<input
					name="email"
					id="email"
					v-model="form.email"
					type="email"
					placeholder="e.g: johndoe@example.com"
					class="border border-neutral-400 rounded-sm py-1.5 px-3 text-sm focus:ring-0 focus:outline"
				/>
				<span
					v-if="err?.email"
					v-for="email in err.email"
					:key="email"
					class="absolute -bottom-4.5 text-center w-full text-xs text-red-500"
					>{{ email }}</span
				>
			</div>
			<div class="flex flex-col gap-1 relative">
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
				<span
					v-if="err?.password"
					
					class="absolute -bottom-4.5 text-center w-full text-xs text-red-500"
					>{{ err?.password[0] }}</span
				>
			</div>
			<div class="flex flex-col gap-1 relative">
				<label for="password_confirmation">Confirm Password</label>
				<input
					name="password_confirmation"
					id="password_confirmation"
					v-model="form.password_confirmation"
					type="password"
					autocomplete="off"
					placeholder="confirm password..."
					class="border border-neutral-400 rounded-sm py-1.5 px-3 text-sm focus:ring-0 focus:outline"
				/>
				<span
					v-if="err?.password"
					class="absolute -bottom-4.5 text-center w-full text-xs text-red-500"
					>{{ err?.password[1] }}</span
				>
			</div>

			<button
				type="submit"
				:disabled="isLoading"
				class="py-1.75 rounded-md bg-yellow-300 hover:bg-amber-300 duration-300 cursor-pointer text-neutral-800 mt-3 shadow-[0px_2px_6px] shadow-yellow-800/40 disabled:text-neutral-500 inline-flex justify-center gap-1 items-center"
			>
				{{ isLoading ? 'Registering..' : 'Register' }}
				<Loader
					v-if="isLoading"
					class="animate-spin size-4.5"
				/>
			</button>

			<span class="mt-2 text-sm text-center"
				>Already have account?
				<RouterLink
					to="/login"
					class="text-blue-500 underline"
					>Login</RouterLink
				></span
			>
		</form>
	</main>
</template>
