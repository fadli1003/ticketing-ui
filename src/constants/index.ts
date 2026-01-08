
import type { AuthFormType } from "@/type";
import { reactive, ref } from "vue";

export const token = ref<string>('')
export const formState = reactive<AuthFormType>({
	name: '',
	email: '',
	password: '',
	password_confirmation: '',
});