<script setup lang="ts">
import HeaderLayout from '@/components/layouts/HeaderLayout.vue';
import { axiosInstance } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';
import { ref } from 'vue';

interface User {
	name: string;
}

const user = ref<User>({ name: '' });
const message = ref('');
const authStore = useAuthStore();
const token = !!localStorage.getItem('token');

if (authStore.successMessage) {
	setTimeout(() => {
		authStore.clearMessage();
		message.value = '';
		user.value = { name: '' };
	}, 4000);
}

const getUser = async () => {
	try {
		const response = await axiosInstance.get('/user');
		user.value = response.data;
	} catch (errs) {
		console.error(errs);
	}
};

if (token) getUser();

if (token && authStore.successMessage) message.value = authStore.successMessage;
</script>
<template>
	<div class="m-auto min-h-screen flex flex-col md:px-7 sm:px-5">
		<span
			v-if="(authStore.successMessage && user.name) || message"
			class="absolute top-25 right-7 bg-black/10 px-4 py-1.5 rounded-full"
		>
			{{ authStore.successMessage || message }}
		</span>

		<header-layout class="mx-auto" />
		<main class="grow flex flex-col items-center justify-center">
			<h3 class="">Home Page</h3>
		</main>
	</div>
</template>
