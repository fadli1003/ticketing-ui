<script setup lang="ts">
import axios from 'axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

interface User {
	name?: string;
	role?: string;
}

axios.defaults.withCredentials = true; // Wajib untuk Sanctum SPA
axios.defaults.headers.common['Accept'] = 'application/json';

const router = useRouter()
axios.interceptors.response.use(
    response => response,
    error => {
        // Jika server mengembalikan status 401 (Unauthenticated)
        if (error.response && error.response.status === 401) {
            // Hapus data user dari local storage atau store (jika ada)
            localStorage.removeItem('user-authenticated');

            // Redirect otomatis ke halaman login Vue
            router.push({ 
                name: 'login', 
                query: { redirect: router.currentRoute.value.fullPath } 
            });
        }
        return Promise.reject(error);
    }
);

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
  <h1 class="text-3xl text-blue-900">admin dashboard</h1>
</template>