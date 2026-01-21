import api from './api';

export default {
  // Enviar datos de registro al backend
  async register(userData) {
    // userData es un objeto: { name: '...', email: '...', password: '...' }
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // Iniciar sesión
  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    // Si la respuesta trae un token, lo guardamos en el navegador (LocalStorage)
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
    }
    return response.data;
  },

  // Obtener mi propio perfil (requiere token, el interceptor lo pondrá solo)
  async getProfile() {
    const response = await api.get('/auth/profile');
    return response.data.user;
  },

  // Cerrar sesión
  logout() {
    localStorage.removeItem('access_token'); // Simplemente borramos el token
  },

  // Helper para saber si estoy logueado (solo verifica si hay token)
  isAuthenticated() {
    return !!localStorage.getItem('access_token');
  }
};
