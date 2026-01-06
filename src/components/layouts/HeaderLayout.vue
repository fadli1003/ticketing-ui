<script setup lang="ts">
	// import { axiosInstance } from '@/lib/api';
import { ref } from 'vue';

	type User = undefined | null ;
	const user = ref<User>(null)

	const setUser = (param: User) => {
		user.value = param
	}

	const loadUser = () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error(`Invalid user data in localStorage. ${err}`);
        localStorage.removeItem('user');
        setUser(null);
      }
    } else {
      setUser(null);
    }
  };

	loadUser();
	// console.log(localStorage.getItem('user'))

	const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

	// const handleLogout = async () => {
	// 	axiosInstance.post('/logout',)
	// } 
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
			<button @click="handleLogout()" to="/login" class="px-5 py-1.75 bg-neutral-400 rounded-md hover:bg-neutral-500"
				>logout</button
			>
		</div>
	</header>
</template>