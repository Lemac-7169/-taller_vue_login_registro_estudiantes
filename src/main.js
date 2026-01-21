import { createApp } from 'vue';
import './assets/main.css';
import App from './App.vue';
import router from './router'; // <--- Importante

const app = createApp(App);

app.use(router); // <--- Usamos el router
app.mount('#app');
