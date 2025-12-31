<template>
  <div class="app_header">
    <!-- HeaderVue emite el valor de búsqueda que escuchamos en App.vue -->
    <HeaderVue @update:buscar="filtrarProductos"/>
  </div>

  <div class="contenedor-principal">
    <!-- Pasamos el valor de búsqueda a los componentes que necesitan filtrado -->
    <router-view :buscar="buscar"/>
  </div>

  <FooterVue/>
</template>

<script>
import FooterVue from './components/FooterVue.vue';
import HeaderVue from './components/HeaderVue.vue';


export default {
  name: 'App',
  components: {
  FooterVue,
  HeaderVue,
  },
  data() {
    return {
      buscar: '',
      };
},
  methods: {
    // Este método actualiza el valor de búsqueda cuando se emite el evento desde HeaderVue
    filtrarProductos(valorBusqueda) {
      this.buscar = valorBusqueda;
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');
:root{
  --color-primario: #1286CE;
  --color-secundario: #6CD4FF;
  --color-tercero: #61A0AF;
  --color-cuarto: #D39C9C;
  --color-quinto: #C46E85;

}
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: var(--color-primario);
  margin-top: 60px;
}
.contenedor-principal{
  width: 100%;
  max-width: 1398px;
  margin: auto;
  
}
.app_header{
  position: sticky;
  top: 0px;
  z-index: 1;
}
</style>
