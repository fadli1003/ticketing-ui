import AdminDashboard from '@/pages/AdminDashboard.vue'
import FormkitLogin from '@/pages/auth/FormkitLogin.vue'
import LoginPage from '@/pages/auth/LoginPage.vue'
import Register from '@/pages/auth/Register.vue'
import HomePage from '@/pages/HomePage.vue'
import JadwalLab from '@/pages/JadwalLab.vue'
import LabInformation from '@/pages/LabInformation.vue'
import { createRouter, createWebHistory } from 'vue-router'
// import { useAuthStore } from '@/stores/authStore'

// const authStore = useAuthStore()

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,

    },
    {
      path: '/register',
      name: 'register',
      component: Register,

    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
    },
    {
      path: '/pinjam-lab',
      name: 'lab info',
      component: LabInformation,
    },
    {
      path: '/jadwal-lab',
      name: 'jadwal lab',
      component: JadwalLab,
    },
    {
      path: '/admin/dashboard',
      name: 'admin dashboard',
      component: AdminDashboard,
      meta: { requiresAuth: true }
    }, 
    {
      path: '/test',
      name: 'test',
      component: FormkitLogin
    }   
  ],
})

// router.beforeEach((to, from, next) => {
//   const isAuthenticated = !!localStorage.getItem('token');

//   if (to.name === 'login' && isAuthenticated) {
//     // Jika mau ke login tapi sudah login, tendang ke dashboard
//     next({ 
//       path: '/', 
//       query: { message: 'Anda sudah login!' } // Kirim pesan lewat query
//     });
//   } else if(!isAuthenticated && to.name !== 'login' && to.name !== 'home' && to.name !== 'register'){
//     next({
//       path: '/login',
//     });
//   }else{
//     next();
//   }
// });

export default router