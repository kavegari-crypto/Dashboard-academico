<template>
  <div class="tarjeta">
    <h3>{{ titulo }}</h3>
    <p class="valor">{{ valor }}</p>
  </div>
</template>

<script setup>

defineProps({
  titulo: {
    type: String,
    required: true
  },
  valor: {
    type: [String, Number],
    required: true
  }
})
</script>

<style scoped>
.tarjeta {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  text-align: center;
  border-left: 5px solid #42b883; 
}
.tarjeta h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  color: #666;
  text-transform: uppercase;
}
.valor {
  font-size: 2rem;
  font-weight: bold;
  margin: 0;
  color: #2c3e50;
}
</style>