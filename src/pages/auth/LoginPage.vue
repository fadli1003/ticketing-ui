<script setup lang="ts">
import { axiosInstance } from '@/lib/api';
import { reactive, ref } from 'vue';

interface LoginForm {
	email: string;
	password: string;
}

const form = reactive<LoginForm>({
	email: '',
	password: '',
});

const message = ref();
const errs = ref();

const register = async (form: LoginForm) => {
	await axiosInstance.get('/sanctum/csrf-cookie');
	try {
		const response = await axiosInstance.post('/login', form);
		console.log(response.data);
		return (message.value = response.data);
	} catch (error) {
		console.log(error);
		return (errs.value = error);
	}
};
// register(form);
</script>
<template>
	<div class="fixed top-7 right-5 flex flex-col gap-2">
		<span
			v-if="errs"
			v-for="err in errs.response.data.errors"
			class="px-5 py-1.75 bg-black/20 text-sm focus:ring-0 focus:outline rounded-full"
		>
			{{ err.toString() }}
		</span>
		<span v-if="message" v-for="item in message">
			{{ item }}
		</span>
	</div>
	<main class="flex h-screen items-center justify-center bg-neutral-200">
		<RouterLink to="/" class="fixed top-5 left-5 underline text-blue-500"> back home </RouterLink>
		<form
			@submit.prevent="register(form)"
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
					placeholder="johndoe@example.com"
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
				class="py-1.75 rounded-md bg-neutral-600 hover:bg-neutral-700 duration-300 cursor-pointer text-white mt-3"
			>
				Login
			</button>
		</form>
	</main>
</template>
