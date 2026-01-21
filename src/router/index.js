import { createRouter, createWebHistory } from 'vue-router';
// Importamos las vistas
import HomeView from '../views/HomeView.vue';
import LoginView from '../views/LoginView.vue';
import RegisterView from '../views/RegisterView.vue';
import ProfileView from '../views/ProfileView.vue';
import authService from '../services/authService';

const routes = [
    { path: '/', component: HomeView }, // Ruta pública (Home)
    {
        path: '/login',
        component: LoginView,
        meta: { guest: true } // Solo para no autenticados
    },
    {
        path: '/register',
        component: RegisterView,
        meta: { guest: true } // Solo para no autenticados
    },
    {
        path: '/profile',
        component: ProfileView,
        meta: { requiresAuth: true }
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

// --- GUARDIÁN DE NAVEGACIÓN ---
router.beforeEach((to, from, next) => {
    const isAuthenticated = authService.isAuthenticated();

    // 1. Si requiere auth y NO estamos logueados -> Login
    if (to.meta.requiresAuth && !isAuthenticated) {
        next('/login');
    }
    // 2. Si es ruta de invitado (login/register) y ESTAMOS logueados -> Profile
    else if (to.meta.guest && isAuthenticated) {
        next('/profile');
    }
    // 3. Dejar pasar
    else {
        next();
    }
});

export default router;