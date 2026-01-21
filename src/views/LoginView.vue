<template>
  <div class="auth-container">
    <div class="card">
      <h2>Iniciar Sesión</h2>
      
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>Correo</label>
          <input v-model="email" type="email" required />
        </div>

        <div class="form-group">
          <label>Contraseña</label>
          <input v-model="password" type="password" required />
        </div>

        <button type="submit" :disabled="isLoading">
          {{ isLoading ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>

      <p v-if="error" class="error">{{ error }}</p>
      <p class="link">
        ¿No tienes cuenta? <router-link to="/register">Regístrate</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import authService from '../services/authService';

const router = useRouter();
const email = ref('');
const password = ref('');
const error = ref('');
const isLoading = ref(false);

const handleLogin = async () => {
  error.value = '';
  isLoading.value = true;
  
  try {
    // Al hacer login, el servicio guardará el token automáticamente
    await authService.login({
      email: email.value,
      password: password.value
    });
    // Redirigir al perfil
    router.push('/profile');
  } catch (err) {
    console.error(err);
    if (err.response) {
      error.value = err.response.data?.message || 'Credenciales inválidas';
    } else if (err.request) {
      error.value = 'No se pudo conectar con el servidor. ¿Está encendido el backend?';
    } else {
      error.value = 'Error: ' + err.message;
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
/* Reutilizamos los estilos del registro */
.auth-container { display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #f0f2f5; }
.card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); width: 100%; max-width: 400px; color: #333; }
.form-group { margin-bottom: 1rem; }
label { display: block; margin-bottom: 0.5rem; font-weight: bold; color: #333; }
input { width: 100%; padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; color: #333; background-color: #fff; }
button { width: 100%; padding: 0.75rem; background-color: #2196F3; color: white; border: none; border-radius: 4px; cursor: pointer; margin-top: 1rem;}
button:disabled { background-color: #ccc; }
.error { color: red; margin-top: 1rem; text-align: center; }
.link { text-align: center; margin-top: 1rem; }
</style>