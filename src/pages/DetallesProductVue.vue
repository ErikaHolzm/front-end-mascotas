<template>
  <router-link to="/catalogo" class="boton">ATRÁS</router-link>
  <article class="todo" v-if="ProductoExistente">
    <div class="contenedor">
      <h1>{{ CartelError }}</h1>
      <button class="modal" @click="showModal = true">
        <div class="imagen__contenedor">
          <img :src="producto.image" alt="" class="imagen-detalle" />
        </div>
      </button>

      <div class="datos">
        <h3 class="nombre">Nombre: {{ producto.title }}</h3>
        <h3 class="descripcion">Descripción: {{ producto.description }}</h3>
        <h3 class="precio">Precio: R$ {{ producto.price }}</h3>
        <div class="contenedor__carrito">
          <button @click="addToCart(producto)" class="carrito">Agregar al carrito</button>
          <div>
            <router-link to="/carrito" class="carrito-boton">🛒 Ver carrito</router-link>
          </div>
        </div>
      </div>
      
      <!-- Rating interactivo -->
      <div class="rating">
        <span
          v-for="n in 5"
          :key="n"
          class="star"
          :class="{ filled: n <= userRating }"
          @click="setUserRating(n)"
        >★</span>
      </div>
    </div>

    <!-- MODAL -->
    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal-content">
        <img :src="producto.image" alt="Imagen ampliada" />
        <button @click="showModal = false" class="close-btn">Cerrar</button>
      </div>
    </div>
  </article>

  <!-- Toast de producto añadido -->
  <div v-if="showToastMessage" class="toast">
    ✔️ Producto añadido al carrito
  </div>
</template>

<script>
//import axios from "axios";

export default {
  name: "DetallesProductVue",
  data() {
    return {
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
],
      CartelError: "",
      ProductoExistente: true,
      carrito: [],
      showModal: false,
      userRating: 0,
      showToastMessage: false,  // Controla la visibilidad del toast
      producto: {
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
    };
  },
  methods: {
    triggerToast() {
      this.showToastMessage = true;  // Hacemos visible el toast
      setTimeout(() => {
        this.showToastMessage = false;  // Lo ocultamos después de 3 segundos
      }, 3000);
    },
    getProducts() {
      const id = this.$route.params.id;
const product = this.productoss.find(prod => prod.id == id);
this.producto = product;

      /*axios
        .get(`http://localhost:3000/api/productos/productos/${id}`)
        .then((response) => {
          if (response.status === 200) {
            this.producto = response.data[0];
            this.ProductoExistente = true;
          } else {
            this.CartelError = "Producto no encontrado";
          }
        })
        .catch((error) => {
          console.log(error);
          this.CartelError = "Error en la consulta SQL";
        });*/
    },
    addToCart(product) {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      let existingProduct = cart.find((item) => item.id === product.id);

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        product.quantity = 1;
        cart.push(product);
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      this.triggerToast();  // Activamos el toast al agregar un producto
      this.carrito = cart;
    },

    removeFromCart(productId) {
      this.carrito = this.carrito.filter((producto) => producto.id !== productId);
      localStorage.setItem("cart", JSON.stringify(this.carrito));
    },
    setUserRating(n) {
      this.userRating = n;
      localStorage.setItem('userRating', n);
    },
  },
  mounted() {
    this.getProducts();

    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) {
      this.carrito = savedCart;
    }

    const savedRating = localStorage.getItem('userRating');
    if (savedRating) {
      this.userRating = parseInt(savedRating);
    }
  },
};
</script>

 


<style scoped>
.toast {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background-color: #1286CE !important;
  color: white;
  padding: 8px 16px;
  border-radius: 16px;
  font-family: Montserrat, sans-serif;
  font-weight: 500;
  font-size: 14px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  z-index: 9999;
  max-width: fit-content;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  line-height: 1;
  opacity: 1;
  transition: opacity 0.3s ease-in-out;
}


/* Para animación de entrada y salida si usás <transition> */
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.3s ease;
}
.toast-enter,
.toast-leave-to {
  opacity: 0;
}
 
 
.carrito-boton {
  width: 100%;
 
  height: 58px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Montserrat;
  font-weight: 700;
  color: white;
  background-color: #1286CE;
  border-radius: 5px;
  text-decoration: none;
}

.carrito-boton:hover {
  background-color: white;
  color: #1286CE;
  border: 1px solid;
  transform: scale(1.08);
}

.imagen-detalle {
  width: 100%;
  justify-content: center;
  align-items: center;
  align-content: center;
}
.modal {
  display: flex;
  height: 260px;
  cursor: pointer;
  background-color: transparent;
  border: none;
}

.todo {
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  background-color: #ffffff;
  align-items: center;
  justify-content: space-around;
  width: auto;
}

.rating {
  display: flex;
  justify-content: center;
  margin-bottom: 10px;
  cursor: pointer;
}

.star {
  font-size: 24px;
  color: #ccc;
  margin: 0 2px;
  transition: color 0.2s;
}

.star.filled {
  color: gold;
}

.precio {
  display: flex;
  width: 100%;
  height: 35px;
  font-family: Montserrat;
  font-size: 34px;
  font-weight: 500;
  color: rgb(63, 63, 63);
  background-color: #ffffff;
  justify-content: center;
}
.descripcion {
  display: flex;
  font-family: Montserrat;
  font-size: 16px;
  color: #4b4b4b;
  width: 100%;
  justify-content: center;
}
.nombre {
  display: flex;
  font-size: 25px;
  width: 639px;
  height: 59;
  font-family: Montserrat;
  color: #4b4b4b;
  width: 100%;
  justify-content: center;
}
.datos {
  display: flex;
  width: 100%;
  height: auto;
  flex-wrap: wrap;
  background-color: rgb(255, 255, 255);
  justify-content: center;
  flex-direction: column;
}

.boton {
  display: flex;
  color: rgb(255, 255, 255);
  width: 68px;
  height: 40px;
  justify-content: center;
  align-items: center;
  border: 1PX SOLID;
  border-radius: 15px;
  font-family: Montserrat;
  font-weight: 650;
  text-decoration: none;
  background-color: #1286CE;
  margin-top: 5px;
}

.boton:hover {
  background-color: white;
  color: #1286CE;
  border-radius: 15px;
  border: 1px solid;
  transform: scale(1.08);
}

.contenedor {
  display: flex;
  height: auto;
  justify-content: center;
  background-color: #ffffff;
  padding: 10px;
  flex-wrap: wrap;
  width: 100%;
  max-width: 800px;
  min-width: 100px;
}

.imagen__contenedor {
  display: flex;
  width: 267px;
  height: 252px;
  justify-content: center;
  background-color: aqua;
}

.carrito {
  width: 100%;
  height: 58px;
  cursor: pointer;
  font-family: Montserrat;
  font-weight: 700;
  color: white;
  background-color: #1286CE;
  border-radius: 5px;
  border: 0;
}

.carrito:hover {
  background-color: white;
  color: #1286CE;
  transform: scale(1.08);
  border: 1px solid;
}

.contenedor__carrito {
  display: flex;
  background-color: #ffffff;
  border-radius: 5px;
  flex-direction: column;
  width: 100%;
 gap: 10px;
}

/* Estilos del modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  max-width: 90%;
  max-height: 90%;
}

.modal-content img {
  max-width: 100%;
  max-height: 80vh;
  border-radius: 5px;
}

.close-btn {
  margin-top: 10px;
  padding: 10px 20px;
  background-color: red;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.close-btn:hover {
  background-color: darkred;
}

/* Estilos del toast */
.toast {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  background-color: #28a745;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  font-size: 16px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  opacity: 0;
  animation: fadeInOut 3s forwards;
}

@keyframes fadeInOut {
  0% {
    opacity: 0;
    top: 0;
  }
  10% {
    opacity: 1;
    top: 20px;
  }
  90% {
    opacity: 1;
    top: 20px;
  }
  100% {
    opacity: 0;
    top: 0;
  }
}
</style>
