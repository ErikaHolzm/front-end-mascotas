<template>
    <article class="todo" v-if="carrito.length">
      <div v-for="producto in carrito" :key="producto.id" class="product_cart">
        <img :src="producto.image" alt="Imagen del producto" class="cart-item-image" />
        <div class="cart-item-details">
          <h3 class="cart-item-name">Nombre: {{ producto.title }}</h3>
          <p class="cart-item-quantity">Cantidad: {{ producto.quantity }}</p>
          <p class="cart-item-price">Precio: R$ {{ producto.price }}</p>
          <button @click="removeFromCart(producto.id)" class="remove-btn">Eliminar</button>
        </div>
      </div>
  
      <div class="finalizar-compra-container">
        <router-link to="/checkout">
          <button class="finalizar-compra-btn">Finalizar compra</button>
        </router-link>
      </div>
    </article>
  
    <article v-else>
        <div class="cont-productos">
            <p>No hay productos en el carrito.</p>
        </div>
      
    </article>
  </template>
  
  <script>
  export default {
    name: "CarritoView",
    data() {
      return {
        carrito: [],
      };
    },
    methods: {
      removeFromCart(productId) {
        this.carrito = this.carrito.filter((producto) => producto.id !== productId);
        localStorage.setItem("cart", JSON.stringify(this.carrito));
      },
    },
    mounted() {
      const savedCart = JSON.parse(localStorage.getItem("cart"));
      if (savedCart) {
        this.carrito = savedCart;
      }
    },
  };
  </script>
  
  <style scoped>
  /* Copiamos los estilos relacionados al carrito directamente */
  .cart-item-details {
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;
    font-family: Montserrat;
    font-weight: 700;
     

  }
  
  .remove-btn {
    background-color: crimson;
    color: white;
    border: none;
    padding: 4px 10px;
    margin-top: 8px;
    cursor: pointer;
    border-radius: 4px;
    font-family: Montserrat;
    font-weight: 700;
  }
  .remove-btn:hover{
    background-color: #ffffff;
    color: black;
    border: 2px solid red;
  }
  .cont-productos{
    display: flex;
    background-color: #ffffff;
    justify-content: center;
    align-items: center;
    padding: 50px;
    font-family: Montserrat;
    font-weight: 600;
    font-size: 50px;
  }
  .todo {
    display: flex;
    flex-direction: column;
    background-color: #ffffff;
    width: 100%;
    padding: 1rem;
    
  }
  
  .product_cart {
    display: flex;
    gap: 10px;
    align-items: center;
    padding: 10px;
    border-radius: 5px;
    background-color: white;
    margin: 10px 0;
    box-shadow: 2px 2px 5px rgb(126, 126, 126);
  }
  
  .cart-item-image {
    height: 116px;
    width: 114px;
    object-fit: cover;
    border-radius: 10px;
    
  }
  
  .finalizar-compra-container {
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }
  
  .finalizar-compra-btn {
    background-color: #1286CE;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    font-weight: bold;
    cursor: pointer;
    font-family: Montserrat;
    border: 1px solid;
  }
  
  .finalizar-compra-btn:hover {
    background-color: white;
    color: #1286CE;
  }
  
  @media (width < 768px) {
    .product_cart {
      flex-direction: column;
      align-items: flex-start;
    }
  
    .cart-item-image {
      width: 80px;
      height: 80px;
    }
  
    .cart-item-details {
      width: 100%;
    }
  }
  </style>
  
  