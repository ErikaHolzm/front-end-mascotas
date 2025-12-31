<template>
  <section>
    <article>
      <!-- Mensaje de error -->
      <h1 v-if="cartelError">{{ cartelError }}</h1>

      <!-- Lista de productos filtrados -->
      <div v-else class="product-list">
        <ProductosVue 
          v-for="product in productosFiltrados" 
          :key="product.id" 
          :datos="product" 
          class="product-list__tarjeta" 
        />
      </div>
    </article>
  </section>
</template>

<script>
import axios from 'axios';
import ProductosVue from '@/components/ProductosVue.vue';

export default {
  name: 'ProductosLista',
  components: {
    ProductosVue,
  },
  data() {
    return {
      productos: [
    {
        "id": 3,
        "title": "capita",
        "description": "capita de tela muy cómoda para ellos ",
        "stock": 6,
        "activo": {
            "type": "Buffer",
            "data": [
                1
            ]
        },
        "image": "https://http2.mlstatic.com/D_NQ_NP_713169-MLU52819060093_122022-O.webp",
        "category": 0,
        "price": 15,
        "color": 1,
        "peso_kg": 0,
        "tamano_perro": 1,
        "especie": 1,
        "edad": 1
    },
    {
        "id": 4,
        "title": "pelota anti estrés",
        "description": "juguete anti estrés con alimento dentro",
        "stock": 50,
        "activo": {
            "type": "Buffer",
            "data": [
                1
            ]
        },
        "image": "https://m.media-amazon.com/images/I/71QsKx8f5XL.jpg",
        "category": 0,
        "price": 55,
        "color": 0,
        "peso_kg": 0,
        "tamano_perro": 0,
        "especie": 1,
        "edad": 3
    },
    {
        "id": 6,
        "title": "casita para perro",
        "description": "cucha para perro de madera",
        "stock": 6,
        "activo": {
            "type": "Buffer",
            "data": [
                1
            ]
        },
        "image": "https://mundomascota.uy/wp-content/uploads/2024/09/Casilla_Madera_Grande_1-scaled-1-300x300.jpg",
        "category": 0,
        "price": 5,
        "color": 3,
        "peso_kg": 0,
        "tamano_perro": 0,
        "especie": 1,
        "edad": 0
    },
    {
        "id": 7,
        "title": "collar",
        "description": "collar resistente para mascotas grandes",
        "stock": 6,
        "activo": {
            "type": "Buffer",
            "data": [
                1
            ]
        },
        "image": "https://imagedelivery.net/4fYuQyy-r8_rpBpcY7lH_A/falabellaCL/116386050_01/public",
        "category": 0,
        "price": 80,
        "color": 1,
        "peso_kg": 0,
        "tamano_perro": 1,
        "especie": 1,
        "edad": 0
    },
    {
        "id": 8,
        "title": "capita para gato",
        "description": "capita de gato con diseño de rey",
        "stock": 6,
        "activo": {
            "type": "Buffer",
            "data": [
                1
            ]
        },
        "image": "https://m.media-amazon.com/images/I/71RcUCvadhL.jpg",
        "category": 0,
        "price": 20,
        "color": 3,
        "peso_kg": 0,
        "tamano_perro": 0,
        "especie": 2,
        "edad": 1
    },
    {
        "id": 9,
        "title": "juguete anti estrés para gato",
        "description": "hierba gatera anti estrés ",
        "stock": 6,
        "activo": {
            "type": "Buffer",
            "data": [
                1
            ]
        },
        "image": "https://acdn.mitiendanube.com/stores/929/283/products/hierba-gatera-011-ea47057da5ba6d4a5f16680887465914-480-0.jpg",
        "category": 0,
        "price": 35,
        "color": 0,
        "peso_kg": 0,
        "tamano_perro": 3,
        "especie": 2,
        "edad": 0
    },
    {
        "id": 10,
        "title": "casita para gato",
        "description": "cucha para gato semicerrada",
        "stock": 6,
        "activo": {
            "type": "Buffer",
            "data": [
                1
            ]
        },
        "image": "https://www.mundopeludo.uy/12963-large_default/cama-tipo-casa-semicerrada-para-gato.jpg",
        "category": 0,
        "price": 90,
        "color": 3,
        "peso_kg": 0,
        "tamano_perro": 3,
        "especie": 2,
        "edad": 3
    },
    {
        "id": 12,
        "title": "gimnasio de gato",
        "description": "divertido, con rascador ",
        "stock": 8,
        "activo": {
            "type": "Buffer",
            "data": [
                1
            ]
        },
        "image": "https://www.agrocampo.com.co/media/catalog/product/cache/d51e0dc10c379a6229d70d752fc46d83/3/3/333303602-min.jpg",
        "category": 3,
        "price": 8.9,
        "color": null,
        "peso_kg": null,
        "tamano_perro": null,
        "especie": null,
        "edad": null
    }
],  // Lista de productos obtenidos
      cartelError: "",  // Mensaje de error
      filtroActivo: true,  // Ejemplo: solo productos activos
    };
  },
  props: {
    body: Object,   // Filtros generales que recibe de los padres
    verificar: Boolean,
    buscar: String   // Prop de búsqueda recibida del padre
  },
  computed: {
  productosFiltrados() {
    try {
      // Verificar si productos está bien definido y tiene elementos
      if (!this.productos || this.productos.length === 0) {
        return [];
      }

      return this.productos.filter(producto => {
        const matchesSearch = producto.title && producto.title.toLowerCase().includes(this.buscar.toLowerCase());
        const matchesActiveFilter = this.filtroActivo ? producto.activo : true;
        return matchesSearch && matchesActiveFilter;
      });
    } catch (error) {
      console.error("Error al filtrar los productos:", error);
      return []; // Retorna un arreglo vacío si hay un error
    }
  }
},



  watch: {
  
  body: {
    handler(newBody) {
      if (newBody && Object.keys(newBody).length > 0) {
       // this.getProducts();
      } else {
        this.cartelError = "No hay filtros disponibles para la consulta";
      }
    },
    immediate: true,
    deep: true
  }
},

  methods: {
    // Consulta al servidor para obtener productos
    getProducts() {
      console.log("Filtros enviados:", this.body); // Depuración
      axios
        .post('http://localhost:3000/api/productos/productosByFilters', this.body)
        
        .then(response => {
          if (response.status === 200 && response.data.length > 0) {
            this.productos = response.data; // Guardar productos
            
            
            this.cartelError = ""; // Limpiar errores
          } else {
            this.productos = []; // Vaciar la lista
            this.cartelError = "No se encontraron productos";
          }
        })
        .catch(error => {
          console.error('Error:', error);
          this.cartelError = "Error en la consulta SQL";
        });
    }
  },
  mounted() {
    // Consultar productos al montar el componente
   //if (this.body && Object.keys(this.body).length > 0) {
     // this.getProducts();
    //}
  }
};
</script>

<style scoped>
.product-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  background-color: rgb(255, 255, 255);
  width: 100%;
  max-width: 1398px;
}
</style>
