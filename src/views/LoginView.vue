<template>
  <div class="login-wrapper">
    <div class="login-box">
      <h1>🏋️‍♂️ GESTION GYM</h1>
      <p>Panel de Acceso</p>
      
      <form @submit.prevent="entrar">
        <div class="input-group">
          <label>Correo</label>
          <input v-model="email" type="email" placeholder="admin@gym.com" required>
        </div>
        
        <div class="input-group">
          <label>Contraseña</label>
          <input v-model="password" type="password" placeholder="password" required>
        </div>

        <button type="submit" :disabled="cargando">
          {{ cargando ? 'Entrando...' : 'INGRESAR' }}
        </button>
        
        <p v-if="error" class="error-msg">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import auth from '../services/auth';

const email = ref('admin@gym.com'); // Prellenado para testear rápido
const password = ref('password');
const error = ref('');
const cargando = ref(false);
const router = useRouter();

const entrar = async () => {
  cargando.value = true;
  error.value = '';
  try {
    await auth.login(email.value, password.value);
    router.push('/dashboard'); // Redirigir al éxito
  } catch (e) {
    error.value = 'Credenciales incorrectas o fallo en servidor';
    console.error(e);
  } finally {
    cargando.value = false;
  }
};
</script>

<style scoped>
.login-wrapper { height: 100vh; display: flex; align-items: center; justify-content: center; background: #1a1a1a; color: white; }
.login-box { background: #2c2c2c; padding: 2rem; border-radius: 10px; width: 100%; max-width: 400px; text-align: center; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
h1 { color: #4ade80; margin-bottom: 0.5rem; font-weight: 900; }
input { width: 100%; padding: 10px; margin: 5px 0 15px; border-radius: 5px; border: none; background: #404040; color: white; }
button { width: 100%; padding: 12px; background: #4ade80; border: none; border-radius: 5px; font-weight: bold; cursor: pointer; transition: 0.3s; }
button:hover { background: #22c55e; }
.error-msg { color: #ff6b6b; margin-top: 10px; font-size: 0.9rem; }
</style>