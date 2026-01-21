<template>
  <div class="home-container">
    <div class="content">
      <h1>Bienvenido al Sistema de Estudiantes</h1>
      <p>Una plataforma moderna para gestionar tu perfil académico.</p>
      
      <div class="actions">
        <router-link to="/login" class="btn btn-primary">Iniciar Sesión</router-link>
        <router-link to="/register" class="btn btn-secondary">Registrarse</router-link>
      </div>

      <div class="features">
        <div class="feature-item">
          <h3>🚀 Rápido</h3>
          <p>Acceso inmediato a tu información.</p>
        </div>
        <div class="feature-item">
          <h3>🔒 Seguro</h3>
          <p>Tus datos protegidos con estándares modernos.</p>
        </div>
        <div class="feature-item">
          <h3>📱 Responsive</h3>
          <p>Úsalo en cualquier dispositivo.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f0f2f5;
  color: #333;
  padding: 2rem;
  text-align: center;
}

.content {
  max-width: 800px;
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

p {
  font-size: 1.25rem;
  color: #666;
  margin-bottom: 2rem;
}

.actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 4rem;
}

.btn {
  padding: 12px 24px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.btn-primary {
  background-color: #4CAF50;
  color: white;
}

.btn-secondary {
  background-color: white;
  color: #4CAF50;
  border: 2px solid #4CAF50;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.feature-item {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.feature-item h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1.25rem;
}

.feature-item p {
  font-size: 1rem;
  margin-bottom: 0;
}
</style>
