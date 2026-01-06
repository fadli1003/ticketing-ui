<script setup lang="ts">
import HeaderLayout from '@/components/layouts/HeaderLayout.vue';
import axios from 'axios';
import { ref } from 'vue';

interface User {
	name?: string;
	role?: string;
}

const data = ref<User>();
const user = async () => {
	try {
		const response = await axios.get('http://localhost:8000/api/users');
		// console.log(response.data);
		return (data.value = response.data);
	} catch (err) {
		console.error(err);
	}
};

user();
</script>
<template>
	<header-layout />
	<main class="grow flex flex-col items-center justify-center h-[100vmin] bg-neutral-100">
		<h3 class="">Home Page</h3>
		<div v-if="data">
			<p>nama : {{ data?.name }}</p>
			<p>role : {{ data?.role }}</p>
		</div>
		<div v-else>loading...</div>
	</main>
</template>
