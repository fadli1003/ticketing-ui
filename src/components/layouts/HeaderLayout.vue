<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { axiosInstance } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';
import { ChevronDown, ChevronUp, Loader2, Menu, XIcon } from 'lucide-vue-next';

type User = {
	name: string;
	email: string;
};

const user = ref<User>({
	name: '',
	email: '',
});

const activeLink = ref(false);
const isLoading = ref(false);
const isMobile = ref(false);
const isFocus = ref(false);
const router = useRouter();
const authStore = useAuthStore();
const isLogin = localStorage.getItem('token');

const toggleNav = () => (isMobile.value = !isMobile.value);
const toggleFocus = () => (isFocus.value = !isFocus.value);

const logout = async () => {
	isLoading.value = true;
	try {
		await axiosInstance.post('/logout');

		localStorage.removeItem('token');
		localStorage.removeItem('user');

		user.value = {
			name: '',
			email: '',
		};
		authStore.setSuccessMessage('Anda telah logout!');
		router.push('/');
	} catch (errs) {
		console.error(errs);
	} finally {
		isLoading.value = false;
		
	}
};
</script>
<template>
	<div class="container">
		<header
			class="h-17 2xl:h-24 2xl:px-10 2xl:text-lg sticky top-0 z-100 flex justify-between items-center px-5 border border-border text-neutral-700 shadow-md rounded-lg sm:mt-3 lg:mt-4 bg-neutral-50"
		>
			<RouterLink
				to="/"
				class="md:text-[22px] text-xl font-semibold lg:font-bold bg-linear-to-r from-yellow-600 to-yellow-300 text-shadow-amber-300 text-shadow-2xs bg-clip-text text-transparent pl-1.5"
			>
				Lab UNP
			</RouterLink>
			<nav
				:class="`md:flex md:gap-5 lg:gap-6 gap-3 font-medium capitalize items-center justify-center ${
					isMobile
						? 'flex absolute top-20 right-5 flex-col bg-white/15 shadow-lg border border-border backdrop-blur-lg px-7 rounded-lg min-h-42 '
						: 'hidden'
				}`"
			>
				<XIcon
					@click="toggleNav"
					v-if="isMobile"
					class="absolute top-1 right-1 border border-black/30 leading-3 p-px size-5 rounded  cursor-pointer"
				/>
				<RouterLink
					to="/admin/dashboard"
					:class="`hover:text-foreground duration-300 transition-transform relative ${
						activeLink ? 'font-semibold' : ''
					}`"
				>
					Daftar Lab
					<span
						class="absolute h-full w-full left-0 transition-all duration-200 hover:border-b-2 hover:border-b-yellow-300"
					/>
				</RouterLink>
				<RouterLink
					to="/pinjam-lab"
					:class="`hover:text-foreground duration-300 transition-transform relative ${
						activeLink ? 'font-semibold' : ''
					}`"
				>
					Fakultas
					<span
						class="absolute h-full w-full left-0 transition-all duration-200 hover:border-b-2 hover:border-b-yellow-300"
					/>
				</RouterLink>
				<RouterLink
					to="/jadwal-lab"
					:class="`hover:text-foreground duration-300 transition-transform relative ${
						activeLink ? 'font-semibold' : ''
					}`"
				>
					jadwal lab
					<span
						class="absolute h-full w-full left-0 transition-all duration-200 hover:border-b-2 hover:border-b-yellow-300"
					/>
				</RouterLink>
			</nav>
			<div class="flex gap-3 items-center font-medium">
				<Menu
					@click="toggleNav"
					class="md:hidden cursor-pointer hover:scale-103 duration-200 border bg-neutral-100 border-neutral-300 rounded-md p-1.25 size-9 shadow-md"
				/>
				<div
					v-if="!isLogin"
					class="flex flex-col w-25 relative capitalize"
				>
					<div
						class="text-center px-1 py-1.75 bg-[#ffee30] rounded-md shadow-[0px_2px_4px] shadow-black/20 flex items-center justify-center"
					>
						<RouterLink
							to="/login"
							class="grow text-center"
							>login</RouterLink
						>
						<span class="w-0.5 h-5.5 bg-white" />
						<ChevronDown class="size-5.5 text-neutral-600 pl-1 cursor-pointer" />
					</div>
					<div
						:class="`absolute flex flex-col w-full ${
							isFocus
								? 'h-auto shadow-lg'
								: 'h-9.5 opacity-0 hover:h-auto hover:opacity-100 hover:shadow-lg'
						} overflow-hidden rounded-md shadow-black/20 transition-all`"
					>
						<div
							to="/login"
							class="text-center px-1 py-1.75 bg-[#ffee30] hover:bg-yellow-300 shadow-[0px_2px_4px] shadow-black/20 rounded-sm flex items-center justify-center"
						>
							<RouterLink
								to="/login"
								class="grow"
								>login</RouterLink
							>
							<span class="w-0.5 h-5.5 bg-white" />
							<ChevronUp
								v-if="isFocus"
								@click="toggleFocus"
								class="size-5.5 text-neutral-600 pl-1"
							/>
							<ChevronDown
								v-else
								@click="toggleFocus"
								class="size-5.5 text-neutral-600 pl-1"
							/>
						</div>
						<RouterLink
							to="/register"
							class="w-full text-center py-1.75 bg-neutral-800 hover:bg-neutral-950 text-neutral-100 transition-colors duration-300 mt-1 rounded-sm"
							>Register</RouterLink
						>
					</div>
				</div>
				<button
					@click="logout"
					v-else
					:disabled="isLoading"
					:class="`flex w-23 items-center justify-center gap-1 py-1.75 bg-neutral-800 hover:bg-neutral-950 text-neutral-100 mt-1 rounded-sm cursor-pointer shadow-[0px_2px_12px] shadow-black/20 self-center`"
				>
					{{ isLoading ? 'wait..' : 'Logout' }}
					<Loader2
						v-if="isLoading"
						class="animate-spin size-4"
					/>
				</button>
			</div>
		</header>
	</div>
</template>
