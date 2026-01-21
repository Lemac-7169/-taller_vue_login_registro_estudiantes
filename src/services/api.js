import axios from 'axios';

// Creamos nuestra propia instancia de Axios
const api = axios.create({
  baseURL: 'http://localhost:3005', // Conexión directa al backend (ahora con CORS habilitado)
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- INTERCEPTOR DE PETICIONES (REQUEST) ---
// Se ejecuta ANTES de que la petición salga de tu navegador
api.interceptors.request.use(
  (config) => {
    // 1. Buscamos si tenemos un token guardado en el navegador
    const token = localStorage.getItem('access_token');

    // 2. Si existe, lo agregamos a la cabecera 'Authorization'
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // "Bearer" es el estándar
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// --- INTERCEPTOR DE RESPUESTAS (RESPONSE) ---
// Se ejecuta CUANDO llega la respuesta del servidor
api.interceptors.response.use(
  (response) => response, // Si todo sale bien, solo pasa la respuesta
  (error) => {
    // Si el servidor nos dice "401 Unauthorized"
    if (error.response && error.response.status === 401) {
      // Significa que tu token expiró o es falso. Lo borramos.
      localStorage.removeItem('access_token');
      // Opcional: Aquí podrías redirigir al login
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
