<template>
  <div class="catalog">
    <!-- FiltradoVue recibe y emite cambios de 'body' -->
     <div>
      <FiltradoVue v-model:body="body" @update:buscar="actualizarBuscar" />

     </div>
    
    <!-- ProductosLista recibe 'body' y 'buscar' como props -->
    <ProductosLista :body="body" :verificar="verificar" :buscar="buscar" />
  </div>
</template>

<script>
import { ref } from 'vue';
import FiltradoVue from '@/components/FiltradoVue.vue';
import ProductosLista from '@/components/ProductosLista.vue';

export default {
  name: 'CatalogoVue',
  components: {
    ProductosLista,
    FiltradoVue
  },
  
  setup() {
    const body = ref({
      price: null,
      color: null,
      edad: null,
      especie: null,
      tamano_perro: null,
    });

    const buscar = ref('');

    const actualizarBuscar = (nuevoValor) => {
    buscar.value = nuevoValor;
  };

    const verificar = ref(true);
    console.log(body);

    return {
      body,  // Body es reactivo y se pasa entre los componentes
      verificar,
      opened: false,
      buscar,
      actualizarBuscar
    };
  }
};
</script>

<style scoped>
.catalog {
  display: flex;
  width: 100%;
  background-color: rgb(255, 255, 255);
  max-width: 1398px;
  min-width: 800px;
}
.filtroOpen{
  display: block;
}
@media (width < 760px) {
    .catalog{
      flex-direction: column;
      min-width: 100px;
      max-width: 100%;
    }
  
}
</style>
