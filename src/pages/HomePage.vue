<script setup lang="ts">
import HeaderLayout from '@/components/layouts/HeaderLayout.vue';
import { axiosInstance } from '@/lib/api';
import { authMsg } from '@/stores/authStore';
import type { User } from '@/type';
import { AxiosError } from 'axios';
import { onMounted, ref } from 'vue';
import { assets } from '@/assets';

import { useAuthStore } from '@/stores/authStore';

const user = ref<User | null>(null);
const message = ref('');
const authStore = authMsg();
const token = localStorage.getItem('user');

const { getUser, msg } = useAuthStore()
// if (authStore.successMessage) {
// 	setTimeout(() => {
// 		authStore.clearMessage();
// 		message.value = '';
// 		user.value = { name: '' };
// 	}, 4000);
// }

// const getUser = async () => {
// 	try {
// 		const response = await axiosInstance.get('/user');
// 		user.value = response.data;
// 	} catch (errs) {
// 		if (errs instanceof AxiosError) {
// 			message.value = errs.response?.data || 'Gagal terhubung ke server.';
// 		} else {
// 			message.value = 'Terjadi kesalahan sistem.';
// 		}
// 	}
// };

// if (token) getUser();

// if (token && authStore.successMessage) message.value = authStore.successMessage;

message.value = msg

getUser
</script>
<template>
	<div class="m-auto min-h-screen flex flex-col md:px-7 sm:px-5 ">
		<span
			v-if="(authStore.successMessage && user?.name) || message"
			class="absolute md:top-23 md:right-7 top-19 right-3 bg-white/60 backdrop-blur-sm px-4 py-1.25 text-sm rounded-full z-100"
		>
			{{ authStore.successMessage || message }}
		</span>

		<header-layout class="mx-auto" />
		<main class="grow flex flex-col mt-5 container mx-auto h-[200vh]">
			<section id="hero" class="bg-neutral-100 h-[calc(100vh-105px)] rounded-xl shadow-xl shadow-black/15 p-5 relative overflow-hidden max-md:max-h-90">
				<img :src="assets.hero_bg" alt="laboratorium unp" class="absolute top-0 left-0 rounded-xl z-0 aspect-16/12 -mt-32">
				<div class="absolute h-full w-full flex flex-col z-10 items-center justify-center gap-2">
					<h3 class="text-xl mt-2 font-bold text-yellow-300 text-center text-shadow-xs">Selamat Datang di</h3>
					<h3 class="text-3xl font-bold text-amber-300 text-shadow-xs text-center uppercase">Laboratorium Terpadu</h3>
					<h3 class="text-4xl mt-2 font-bold tracking-widest text-amber-300 text-shadow-lg text-center uppercase">Universitas Negeri Padang</h3>
				</div>
			</section>
		</main>
	</div>
</template>
