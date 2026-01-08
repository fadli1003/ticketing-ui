<script setup lang="ts">
import { axiosInstance } from '@/lib/api';
import { reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

interface RegisterForm {
	name: string;
	email: string;
	password: string;
	password_confirmation: string;
}

const router = useRouter()
const route = useRoute()

const err = ref();
const isLoading = ref(false)

const form = reactive<RegisterForm>({
	name: '',
	email: '',
	password: '',
	password_confirmation: '',
});

const register = async (form: RegisterForm) => {
	err.value = null
	isLoading.value = true

	await axiosInstance.get('/sanctum/csrf-cookie', {
		baseURL: 'http://localhost:8000',
	});
	try {
		await axiosInstance.post('/register', form);
		const target = route.query.redirect || '/';
		const redirectPath = Array.isArray(target) ? target[0] : target;
		router.push(redirectPath || '/')
	} catch (error) {
		err.value = error
	}finally{
		isLoading.value = false
	}
};
</script>
<template>
	<div class="fixed top-7 right-5 flex flex-col gap-2 max-sm:text-xs max-md:text-sm">
		<span
			v-if="err"
			v-for="e in err.response.data.errors"
			class="px-5 py-1.75 bg-black/20 text-sm focus:ring-0 focus:outline rounded-full"
		>
			{{ e.toString() }}
		</span>
	</div>
	<main class="flex h-screen items-center justify-center bg-neutral-200">
		<RouterLink
			to="/"
			class="fixed top-5 left-5 underline text-blue-500"
			>Back home</RouterLink
		>

		<form
			@submit.prevent="register(form)"
			class="flex flex-col gap-3 p-10 rounded-lg shadow-lg shadow-black/10 w-[clamp(320px,400px,500px)] bg-neutral-100"
		>
			<h3 class="text-center text-2xl font-semibold leading-6">Register</h3>
			<div class="flex flex-col gap-1">
				<label for="name">Name</label>
				<input
					name="name"
					id="name"
					v-model="form.name"
					type="text"
					placeholder="e.g: john doe"
					class="border border-neutral-400 rounded-sm py-1.5 px-3 text-sm focus:ring-0 focus:outline"
				/>
			</div>
			<div class="flex flex-col gap-1">
				<label for="email">Email</label>
				<input
					name="email"
					id="email"
					v-model="form.email"
					type="email"
					placeholder="e.g: johndoe@example.com"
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
			<div class="flex flex-col gap-1">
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
			</div>

			<button
				type="submit"
				:disabled="isLoading"
				class="py-1.75 rounded-md bg-yellow-300 hover:bg-amber-300 duration-300 cursor-pointer text-neutral-800 mt-3 shadow-[0px_2px_6px] shadow-yellow-800/40"
			>
				{{ isLoading ? 'Registering..' : 'Register' }}
			</button>

			<span class="mt-2 text-sm text-center">Already have account? <RouterLink to="/login" class="text-blue-500 underline">Login</RouterLink></span>	
		</form>
	</main>
</template>
