<script setup lang="ts">
import { axiosInstance } from '@/lib/api';
import { reactive, ref } from 'vue';

interface RegisterForm {
	name: string;
	email: string;
	password: string;
	password_confirmation: string;
}

// const emptyForm: RegisterForm = {
// 	name: '',
// 	email: '',
// 	password: '',
// 	password_confirmation: '',
// };

// type FormState = typeof emptyForm & { id?: number };
// const form = ref<FormState>(emptyForm);


const props = defineProps({
	message: {
		type: String,
		required: false
	},
	errors : {
		type: String,
		required: false
	}
})

const form = reactive<RegisterForm>({
	name: '',
	email: '',
	password: '',
	password_confirmation: '',
});

const err = ref()

const register = async (form: RegisterForm) => {
	await axiosInstance.get('/sanctum/csrf-cookie');
	try {
		const response = await axiosInstance.post('/register', 
		// {
		// 	name: form.name,
		// 	email: form.email,
		// 	password: form.password,
		// 	password_confirmation: form.password_confirmation,
		// }
		form
		);
		console.log(response.data);
	} catch (error) {
		console.log(error);
		return err.value = error;
	}
};
// register(form);
</script>
<template>
	<div class="fixed top-7 right-5 flex flex-col gap-2">
		<span v-if="err" v-for="e in err.response.data.errors" class=" px-5 py-1.75 bg-black/20 text-sm focus:ring-0 focus:outline rounded-full">
			{{ e.toString() }}
		</span>
		<span v-if="$props">
			{{ [$props.message] }}
			{{ props.errors }}
		</span>
	</div>
	<main class="flex h-screen items-center justify-center bg-neutral-200">
		<RouterLink to="/" class="fixed top-5 left-5 underline text-blue-500">back home</RouterLink>
		<form
			@submit.prevent="register(form)"
			class="flex flex-col gap-3 p-10 rounded-lg shadow-lg shadow-black/10 w-[clamp(320px,400px,500px)] bg-neutral-100"
		>
			<h3 class="text-center text-2xl font-semibold leading-6">Register</h3>
			<div class="flex flex-col gap-1">
				<label for="name">Name</label>
				<input
					name="name"
					id="name"
					v-model="form.name"
					type="text"
					placeholder="e.g. john doe"
					class="border border-neutral-400 rounded-sm py-1.5 px-3 text-sm focus:ring-0 focus:outline"
				/>
			</div>
			<div class="flex flex-col gap-1">
				<label for="email">Email</label>
				<input
					name="email"
					id="email"
					v-model="form.email"
					type="email"
					placeholder="johndoe@example.com"
					class="border border-neutral-400 rounded-sm py-1.5 px-3 text-sm focus:ring-0 focus:outline"
				/>
			</div>
			<div class="flex flex-col gap-1">
				<label for="password">Password</label>
				<input
					name="password"
					id="password"
					v-model="form.password"
					type="password"
					placeholder="your password..."
					autocomplete="off"
					class="border border-neutral-400 rounded-sm py-1.5 px-3 text-sm focus:ring-0 focus:outline"
				/>
			</div>
			<div class="flex flex-col gap-1">
				<label for="password_confirmation">Confirm Password</label>
				<input
					name="password_confirmation"
					id="password_confirmation"
					v-model="form.password_confirmation"
					type="password"
					autocomplete="off"
					placeholder="confirm password..."
					class="border border-neutral-400 rounded-sm py-1.5 px-3 text-sm focus:ring-0 focus:outline"
				/>
			</div>

			<button
				type="submit"
				class="py-1.75 rounded-md bg-neutral-600 hover:bg-neutral-700 duration-300 cursor-pointer text-white mt-3"
			>
				Register
			</button>
		</form>
	</main>
</template>
