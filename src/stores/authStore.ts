import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    successMessage: ''
  }),
  actions: {
    setSuccessMessage(msg: string) {
      this.successMessage = msg;
    },
    clearMessage() {
      this.successMessage = '';
    }
  }
});