<template>
  <div class="auth-container">
    <div class="card">
      <h2>Registro de Estudiante</h2>
      
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label>Nombre Completo</label>
          <!-- v-model conecta el input con la variable 'name' -->
          <input v-model="name" type="text" required placeholder="Tu nombre" />
        </div>

        <div class="form-group">
          <label>Correo Electrónico</label>
          <input v-model="email" type="email" required placeholder="correo@ejemplo.com" />
        </div>

        <div class="form-group">
          <label>Contraseña</label>
          <input v-model="password" type="password" required placeholder="******" />
        </div>

        <button type="submit" :disabled="isLoading">
          {{ isLoading ? 'Registrando...' : 'Registrarse' }}
        </button>
      </form>

      <p v-if="error" class="error">{{ error }}</p>
      <p class="link">
        ¿Ya tienes cuenta? <router-link to="/login">Inicia Sesión</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
// Importamos el hook useRouter para poder redirigir al usuario
import { useRouter } from 'vue-router';
import authService from '../services/authService';

const router = useRouter();

// Variables reactivas (estado)
const name = ref('');
const email = ref('');
const password = ref('');
const error = ref('');
const isLoading = ref(false);

  const handleRegister = async () => {
  error.value = '';
  isLoading.value = true;
  
  try {
    // Llamamos a nuestro servicio
    await authService.register({
      nombre: name.value,
      email: email.value,
      password: password.value
    });
    // Si todo va bien, redirigimos al login
    alert('Registro exitoso. Ahora inicia sesión.');
    router.push('/login');
  } catch (err) {
    console.error(err); // Para debug en consola
    // Capturamos el error del backend
    if (err.response) {
       error.value = err.response.data?.message || 'Error al registrarse';
    } else if (err.request) {
       error.value = 'No se pudo conectar con el servidor. Asegúrate de que el backend esté corriendo en el puerto 3005.';
    } else {
       error.value = 'Error inesperado: ' + err.message;
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
/* Estilos básicos para que se vea decente */
.auth-container { display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #f0f2f5; }
.card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); width: 100%; max-width: 400px; color: #333; }
.form-group { margin-bottom: 1rem; }
label { display: block; margin-bottom: 0.5rem; font-weight: bold; color: #333; }
input { width: 100%; padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; color: #333; background-color: #fff; }
button { width: 100%; padding: 0.75rem; background-color: #4CAF50; color: white; border: none; border-radius: 4px; cursor: pointer; margin-top: 1rem;}
button:disabled { background-color: #ccc; }
.error { color: red; margin-top: 1rem; text-align: center; }
.link { text-align: center; margin-top: 1rem; }
</style>