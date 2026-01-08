export interface FormErrors{
  name?: string| string[];
  email: string | string[];
  password: string | string[];
	message?: string;
}
export interface AuthFormType {
  name?: string;
  email: string;
	password: string;
  password_confirmation?: string;
  posisi?: 'mahasiswa'|'dosen'; 
}
export interface ValidationError {
	message: string;
	errors?: Record<string, string[]>;
}

export interface User {
	id?: number;
  name?: string;
  email?: string;
  role?: string; 
}