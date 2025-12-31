<template >

    <section>
        <article >
          <div class="contenedor_general">
            <h2 class="ofertas">Ofertas para cachorros</h2>
          </div>
            
            <div class="contenedor1">
                <CardOfertasVue v-for="item in productoss" :key="item.id" :cont="item" class="ofertas__tarjeta"/>
            </div>
            <div class="contenedor_general">
              <h2 class="ofertas2">Ofertas para gatos</h2>
            </div>
            
            <div class="contenedor">
                <CardOfertasVue v-for="item in productoss" :key="item.id" :cont="item" class="ofertas__tarjeta2"/>
            </div>
        </article>
    </section>
</template>


<script>
import axios from 'axios';

import CardOfertasVue from '@/components/CardOfertasVue.vue';
export default {
    name: 'OfertasVue',
    components: {
        CardOfertasVue
    },
    data(){
        return{
                productoss: [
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
    }
]
                
        }
    },
    methods: {
    getProducts() {
      axios
        .get(`http://localhost:3000/api/productos/productos`)
        .then((response) => {
          this.productoss = response.data.slice(0,4);
          console.log(this.productoss)
        })
        .catch((error) => {
          console.log(error);
        });
    },
    getProductByCategory(category) {
      axios
        .get(`https://fakestoreapi.com/products/category/${category}`)
        .then((response) => {
          this.productos = response.data;
        })
        .catch((error) => {
          console.log(error);
        });
    },
    count() {
      this.contador++;
    },
  },

  mounted() {
    //this.getProducts();
  },
}

</script>
<style scoped>
.contenedor{
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    
}
.contenedor1{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    
    
}
.ofertas__tarjeta{
  display: flex;
  width: min-content;
  
  
    
}
.contenedor_general{
  display: flex;
  flex-wrap: wrap;
}
.ofertas{
    font-family: Montserrat;
    font-size: 25px;
    font-weight: 500;
    display: flex;
    justify-content: center;
    width: 450px;
    
}
.ofertas2{
    font-family: Montserrat;
    font-size: 25px;
    font-weight: 500;
    width: 390px;
    display: flex;
    justify-content: center;
    
    
}
.ofertas__tarjeta2{
    display: flex;
    width: min-content;

    
}
</style>