<template>
  <div class="profile-container">
    <div class="card" v-if="user">
      <h1>Hola, {{ user.nombre }}! 👋</h1>
      <p>Bienvenido a tu área privada.</p>
      
      <div class="info">
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>ID:</strong> {{ user.userId }}</p>
      </div>

      <button @click="logout" class="btn-logout">Cerrar Sesión</button>
    </div>
    <p v-else>Cargando perfil...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import authService from '../services/authService';

const router = useRouter();
const user = ref(null);

// onMounted se ejecuta automáticamente cuando el componente aparece en pantalla
onMounted(async () => {
  try {
    // Pedimos el perfil al backend
    // No necesitamos pasar token manualmente, el interceptor lo hace
    user.value = await authService.getProfile();
  } catch (error) {
    // Si falla (ej. token vencido), sacamos al usuario
    authService.logout();
    router.push('/login');
  }
});

const logout = () => {
  authService.logout();
  router.push('/login');
};
</script>

<style scoped>
.profile-container { padding: 2rem; display: flex; justify-content: center; }
.card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); width: 100%; max-width: 500px; text-align: center; color: #333; }
.info { background: #f9f9f9; padding: 1rem; margin: 1rem 0; text-align: left; border-radius: 4px; color: #333; }
.btn-logout { background-color: #f44336; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; }
</style>
