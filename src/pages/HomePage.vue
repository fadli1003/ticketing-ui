<script setup lang="ts">
import HeaderLayout from '@/components/layouts/HeaderLayout.vue';
import { useAuthStore } from '@/stores/authStore';

const authStore = useAuthStore();
// onUnmounted(() => {
//   authStore.clearMessage();
// });
if(authStore.successMessage){
	setTimeout(() => authStore.clearMessage(), 3000);
}

</script>
<template>
	<div class="container m-auto min-h-screen flex flex-col md:px-7 sm:px-5">
		<span v-if="authStore.successMessage" class="absolute top-25 right-7 bg-black/10 px-4 py-1.5 rounded-full">
			{{ authStore.successMessage }}
		</span>
		<header-layout />
		<main class="grow flex flex-col items-center justify-center">
			<h3 class="">Home Page</h3>
			
		</main>
	</div>
</template>
