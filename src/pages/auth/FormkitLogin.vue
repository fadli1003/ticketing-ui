<script lang="ts" setup>
  import { FormKit } from '@formkit/vue';
  import useAuthStore from '@/stores/authStore';
  
  const authStore = useAuthStore()
</script>
<template>
  <div class="min-h-screen flex items-center justify-center">
    <div class="rounded-xl p-8 bg-white shadow-lg">
      <FormKit type="form" @submit="authStore.login" submit-label="Login" class="p-8 bg-white border shadow-lg rounded-lg min-w-80 lg:min-w-90">
        <h3 class="text-xl font-semibold text-center mb-4 tracking-wide mt-0 leading-3.5">Login</h3>
        <FormKit 
          name="email" 
          type="text" 
          label="Email" 
          placeholder="Enter your Email" label-class="font-semibold"
        />
        <FormKit 
          name="password" 
          type="password" 
          label="password"
          placeholder="Enter your password" label-class="font-semibold"
        />
        <div class="text-xs text-gray-600 mb-3 text-center">
          Don't have account? 
          <RouterLink to="/register" class="text-yellow-600 hover:underline"
          >Register</RouterLink>
        </div>
      </FormKit>
    </div>
  </div>
</template>