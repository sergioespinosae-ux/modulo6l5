<template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/catalogo">Catálogo</router-link> |
    <router-link to="/about">About/Acerca</router-link>
  </nav>
  <main>
    <router-view />
  </main>
</template>

<style>
/* Estilos mínimos para visualización */
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
nav {
  margin-bottom: 20px;
}
nav a {
  font-weight: bold;
  color: #2c3e50;
}
nav a.router-link-exact-active {
  color: #42b983;
}
</style>