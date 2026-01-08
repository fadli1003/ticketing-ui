<script setup lang="ts">
import HeaderLayout from '@/components/layouts/HeaderLayout.vue';
import axios, { AxiosError } from 'axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

interface User {
  name?: string;
  role?: string;
}
const data = ref<User>();
const router = useRouter();

axios.defaults.withCredentials = true;
axios.defaults.headers.common['Accept'] = 'application/json';

axios.interceptors.response.use(
  (response) => response,
  (error) => {
	if (error.response && error.response.status === 401) {
	  localStorage.removeItem('token');

		router.push({
		name: 'login',
		  query: { redirect: router.currentRoute.value.fullPath },
		  });
		}
	  return Promise.reject(error);
	}
);

const user = async () => {
  try {
    const response = await axios.get('http://localhost:8000/api/user');
    return (data.value = response.data);
  } catch (err) {
	  if(err instanceof AxiosError){

    }
  }
};

user();
</script>
<template>
  <header-layout/>
	<h1 class="text-3xl text-blue-900">admin dashboard</h1>
</template>
