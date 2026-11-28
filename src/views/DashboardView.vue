<template>
  <div class="dashboard">
    <h1>Dashboard Académico</h1>

    <!-- ESTADO: CARGANDO -->
    <div v-if="cargando" class="estado-mensaje">
      <p>Cargando datos de estudiantes...</p>
    </div>

    <!-- ESTADO: ERROR -->
    <div v-else-if="error" class="estado-mensaje error">
      <p>❌ {{ error }}</p>
      <button @click="cargarDatos">Reintentar</button>
    </div>

    
    <div v-else>
      <div class="indicadores">
        <TarjetaIndicador titulo="Total Estudiantes" :valor="estudiantesFiltrados.length" />
        <TarjetaIndicador titulo="Promedio General" :valor="promedioGeneral.toFixed(2)" />
        <TarjetaIndicador titulo="Programas" :valor="programasUnicos" />
      </div>

      <!-- Filtros -->
      <div class="filtros">
        <input 
          v-model="filtroTexto" 
          type="text" 
          placeholder="Buscar por nombre..."
          class="input-busqueda"
        >
        <select v-model="filtroPrograma" class="select-filtro">
          <option value="">Todos los programas</option>
          <option v-for="prog in listaProgramas" :key="prog" :value="prog">
            {{ prog }}
          </option>
        </select>
      </div>

      
      <div v-if="estudiantesFiltrados.length === 0" class="estado-mensaje">
        <p> No se encontraron estudiantes con esos filtros.</p>
      </div>

      
      <table v-else class="tabla-estudiantes">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Programa</th>
            <th>Semestre</th>
            <th>Promedio</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="est in estudiantesFiltrados" :key="est.id">
            <td>{{ est.id }}</td>
            <td>{{ est.nombre }}</td>
            <td>{{ est.programa }}</td>
            <td>{{ est.semestre }}</td>
            <td>{{ est.promedio }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { obtenerEstudiantes } from '../services/api';
import TarjetaIndicador from '../components/TarjetaIndicador.vue';


const estudiantes = ref([]);
const cargando = ref(false);
const error = ref(null);
const filtroTexto = ref('');
const filtroPrograma = ref('');


const cargarDatos = async () => {
  cargando.value = true;
  error.value = null;
  try {

    const datos = await obtenerEstudiantes();
    estudiantes.value = datos;
  } catch (err) {
    error.value = 'No se pudieron cargar los datos. Verifica tu conexión.';
    console.error(err);
  } finally {
    cargando.value = false;
  }
};


onMounted(() => {
  cargarDatos();
});


const listaProgramas = computed(() => {
  if (!estudiantes.value.length) return [];
  return [...new Set(estudiantes.value.map(e => e.programa))];
});


const estudiantesFiltrados = computed(() => {
  let resultado = estudiantes.value;
  
  
  if (filtroTexto.value) {
    resultado = resultado.filter(e => 
      e.nombre.toLowerCase().includes(filtroTexto.value.toLowerCase())
    );
  }
  

  if (filtroPrograma.value) {
    resultado = resultado.filter(e => e.programa === filtroPrograma.value);
  }
  
  return resultado;
});


const promedioGeneral = computed(() => {
  if (!estudiantesFiltrados.value.length) return 0;
  const suma = estudiantesFiltrados.value.reduce((acc, e) => acc + e.promedio, 0);
  return suma / estudiantesFiltrados.value.length;
});

const programasUnicos = computed(() => listaProgramas.value.length);
</script>

<style scoped>
.dashboard {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  font-family: 'Segoe UI', sans-serif;
}
.estado-mensaje {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
  color: #666;
}
.estado-mensaje.error {
  color: #dc3545;
  background: #f8d7da;
  border-radius: 8px;
}
.indicadores {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}
.filtros {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}
.input-busqueda, .select-filtro {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  flex: 1;
  min-width: 200px;
}
.tabla-estudiantes {
  width: 100%;
  border-collapse: collapse;
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;
}
.tabla-estudiantes th {
  background: #42b883;
  color: white;
  padding: 1rem;
  text-align: left;
}
.tabla-estudiantes td {
  padding: 0.8rem 1rem;
  border-bottom: 1px solid #eee;
}
.tabla-estudiantes tr:last-child td {
  border-bottom: none;
}
.tabla-estudiantes tr:hover {
  background: #f5f5f5;
}
button {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
}
/* Responsive */
@media (max-width: 600px) {
  .tabla-estudiantes {
    font-size: 0.9rem;
  }
  .tabla-estudiantes th, .tabla-estudiantes td {
    padding: 0.5rem;
  }
}
</style>