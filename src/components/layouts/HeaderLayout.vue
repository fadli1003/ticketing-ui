<script setup lang="ts">
import { axiosInstance } from '@/lib/api';
import { ref } from 'vue';

type User = undefined | null;

const user = ref<User>(null);
const isLogin = ref(false);
const isMobile = ref(false);
const activeLink = ref(false);

const userId = ref();

const setUser = (param: User) => (user.value = param);
const toggleNav = () => (isMobile.value = !isMobile.value);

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

const handleLogout = (id: number) => {
	setUser(null);
	if (confirm('yakin ingin logout?')) {
		axiosInstance.post('/logout', id);
		localStorage.removeItem('token');
		localStorage.removeItem('user');
	}
};
</script>
<template>
	<header class="h-16 2xl:h-24 2xl:px-10 2xl:text-lg sticky top-0 z-100 flex justify-between items-center px-5 border border-border text-neutral-700 shadow-md rounded-lg sm:mt-3 lg:mt-4 bg-neutral-50">
		<RouterLink
			to="/"
			class="md:text-[22px] text-lg font-semibold"
		>
			Lab UNP
		</RouterLink>
		<nav
			:class="`md:flex md:gap-5 lg:gap-6 gap-3 font-medium capitalize ${
				isMobile
					? 'flex absolute top-20 right-5 flex-col bg-white/15 shadow-lg border border-border backdrop-blur-lg py-5 px-7 rounded-lg min-h-42 items-center justify-center'
					: 'hidden'
			}`"
		>
			<span @click="toggleNav" v-if="isMobile" class="absolute top-2 right-2 border border-black/40 leading-3 pb-0.75 px-0.75 rounded cursor-pointer">&xopf;</span>
			<RouterLink
				to="/lab"
				:class="`hover:text-foreground duration-300 transition-transform relative ${
					activeLink ? 'font-semibold' : ''
				}`"
			>
				Daftar Lab
				<span class="absolute h-full w-full left-0 transition-all duration-200 hover:border-b-2 hover:border-b-neutral-700"/>
			</RouterLink>
			<RouterLink
				to="/pinjam-lab"
				:class="`hover:text-foreground duration-300 transition-transform relative ${
					activeLink ? 'font-semibold' : ''
				}`"
			>
				Fakultas
				<span class="absolute h-full w-full left-0 transition-all duration-200 hover:border-b-2 hover:border-b-neutral-700"/>
			</RouterLink>
			<RouterLink
				to="/jadwal-lab"
				:class="`hover:text-foreground duration-300 transition-transform relative ${
					activeLink ? 'font-semibold' : ''
				}`"
			>
				jadwal lab
				<span class="absolute h-full w-full left-0 transition-all duration-200 hover:border-b-2 hover:border-b-neutral-700"/>
			</RouterLink>
		</nav>
		<div class="flex gap-3 font-medium">
			<button
				@click="toggleNav"
				class="md:hidden cursor-pointer hover:scale-105 duration-200"
			>
				{{ isMobile ? 'mobile' : 'notMobile' }}
			</button>
			<div class="flex flex-col w-24 relative capitalize">
				<RouterLink
					to="/login"
					class="text-center py-1.75 bg-gray-200 rounded-md shadow-[0px_2px_4px] shadow-black/20 hover:hidden"
					>login &UpEquilibrium;</RouterLink
				>
				<div
					class="absolute flex flex-col w-full h-9.5 overflow-hidden hover:h-auto rounded-md hover:opacity-100 opacity-0 hover:shadow-lg shadow-black/20 duration-300 transition-all"
				>
					<RouterLink
						to="/login"
						class="text-center py-1.75 bg-gray-200 hover:bg-neutral-300"
					>
						login &UpEquilibrium;
					</RouterLink>
					<RouterLink
						to="/register"
						class="w-full text-center py-1.75 bg-neutral-800 hover:bg-neutral-950 text-neutral-100 transition-colors duration-300"
						v-if="!isLogin"
						>Register</RouterLink
					>
					<button
						@click="handleLogout(userId)"
						class="w-full text-center px-5 py-1.75 bg-neutral-950 hover:bg-neutral-800 text-neutral-100"
						v-else
					>
						logout
					</button>
				</div>
			</div>
		</div>
	</header>
</template>
