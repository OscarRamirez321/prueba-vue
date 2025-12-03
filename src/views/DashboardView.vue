<template>
  <div class="dash-wrapper">
    <nav>
      <h2>Bienvenido, {{ user?.name }}</h2>
      <button @click="salir">Cerrar Sesión</button>
    </nav>
    
    <div class="content">
      <h3>📅 Clases Disponibles (Desde Laravel)</h3>
      <div class="grid">
        <div v-for="clase in clases" :key="clase.id_clase" class="card">
          <h4>{{ clase.nombre_clase }}</h4>
          <p>🕒 {{ new Date(clase.horario).toLocaleString() }}</p>
          <span class="badge">Cupos: {{ clase.capacidad_maxima }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import auth from '../services/auth';

const user = ref(auth.getUser());
const clases = ref([]);
const router = useRouter();

onMounted(async () => {
  if (!user.value) return router.push('/');
  
  try {
    // Usamos axios configurado para pedir las clases a tu GymController
    const res = await auth.getApi().get('/clases'); 
    clases.value = res.data;
  } catch (e) {
    alert('Error cargando clases');
  }
});

const salir = () => {
  auth.logout();
  router.push('/');
};
</script>

<style scoped>
.dash-wrapper { min-height: 100vh; background: #f3f4f6; color: #1f2937; }
nav { background: #1f2937; color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
nav button { background: #ef4444; color: white; border: none; padding: 5px 15px; border-radius: 5px; cursor: pointer; }
.content { padding: 2rem; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1rem; margin-top: 1rem; }
.card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); border-left: 5px solid #4ade80; }
.badge { background: #dbeafe; color: #1e40af; padding: 2px 8px; border-radius: 10px; font-size: 0.8rem; }
</style>