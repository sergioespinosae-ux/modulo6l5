import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/HomeView.vue';
import CatalogoView from '../views/CatalogoView.vue';
import ProductoView from '../views/ProductoView.vue';
import AboutView from '../views/AboutView.vue';

const routes = [
  // 1. Home
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  
  // 2. Catalog
  {
    path: '/catalogo',
    name: 'Catalogo',
    component: CatalogoView,
  },
  
  // 3. Product (Ruta Dinámica)
  {
    path: '/producto/:id',
    name: 'Producto',
    component: ProductoView,
    // Comportamiento Adicional: props: true para pasar el parámetro :id como prop
    props: true,
  },
  
  // Comportamiento Adicional: Redirección simple
  {
    path: '/inicio',
    redirect: '/', // Redirige /inicio a /
  },
  
  // Comportamiento Adicional (Opcional): Alias
  {
    path: '/about',
    name: 'About',
    component: AboutView,
    alias: '/acerca', // El alias permite acceder a la misma vista desde /acerca
  },
];

const router = createRouter({
  // Requisito Técnico: createWebHistory()
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;