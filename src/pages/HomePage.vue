<script setup lang="ts">
import axios from 'axios';

const user = async () => {
	try {
		const response = await axios.get('http://localhost:8000/api/users');
		console.log(response.data);
	} catch (err) {
		console.error(err);
	}
};

user();
</script>
<template>
	<header class="flex justify-between items-center px-5 py-5">
		<nav class="text-2xl font-semibold">Home</nav>
		<div class="flex gap-3">
			<RouterLink to="/register" class="px-5 py-1.75 bg-gray-300 rounded-md hover:bg-neutral-200"
				>register</RouterLink
			>
			<RouterLink to="/login" class="px-5 py-1.75 bg-neutral-400 rounded-md hover:bg-neutral-500"
				>Login</RouterLink
			>
		</div>
	</header>
	<main class="grow flex items-center justify-center h-[100vmin] bg-neutral-100">
		<h3 class="">Home Page</h3>
	</main>
</template>
