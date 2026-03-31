<template>
  <div class="producto-detalle">
    <h1>Detalle del Producto</h1>
    <p>El ID del producto seleccionado es: <strong>{{ id }}</strong></p>
    <router-link to="/catalogo">Volver al Catálogo</router-link>
  </div>
</template>

<script setup>
defineProps({
  id: {
    type: String,
    required: true
  }
});
</script>