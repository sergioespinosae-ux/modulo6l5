<template>
  <div class="catalogo">
    <h1>Catálogo de Productos</h1>
    <ul>
      <li v-for="producto in products" :key="producto.id">
        <article>
          <h2 class="producto-nombre">
            {{ producto.name }}
          </h2>
          <p class="producto-id">
            ID: {{ producto.id }}
          </p>
          <router-link
            :to="`/producto/${producto.id}`"
            :aria-label="`Ver detalles del producto ${producto.name} (ID: ${producto.id})`"
          >
            Ver Detalle
          </router-link>
        </article>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const products = ref([
  { id: 101, name: 'Laptop' },
  { id: 102, name: 'Smartphone' },
  { id: 103, name: 'Tablet' },
]);
</script>