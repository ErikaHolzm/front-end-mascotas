<template>
    <div class="checkout">
      <h1>Finalizar Compra</h1>
      
      <!-- Resumen de los productos en el carrito -->
      <div v-if="carrito.length > 0" class="cart-summary">
        <h2>Productos en tu carrito:</h2>
        <div v-for="producto in carrito" :key="producto.id" class="product-item">
          <img :src="producto.image" alt="Imagen del producto" class="product-image" />
          <div class="product-details">
            <p>{{ producto.title }} (x{{ producto.quantity }})</p>
            <p>Precio: R$ {{ producto.price * producto.quantity }}</p>
          </div>
        </div>
  
        <!-- Total -->
        <div class="total">
          <p><strong>Total:</strong> R$ {{ totalAmount }}</p>
        </div>
      </div>
  
      <!-- Formulario de compra -->
      <div class="checkout-form">
        <h2>Completa tus datos</h2>
        <form @submit.prevent="handleCheckout">
          <label for="name">Nombre:</label>
          <input type="text" id="name" v-model="name" required />
  
          <label for="address">Dirección:</label>
          <input type="text" id="address" v-model="address" required />
  
          <label for="email">Correo electrónico:</label>
          <input type="email" id="email" v-model="email" required />
  
          <!-- Botón deshabilitado hasta que el pago sea validado -->
          <button type="submit" class="checkout-btn" :disabled="!pagoValidado">
            Finalizar Compra
          </button>
          <!-- <PaypalVue class="paypal" @pago-aprobado="pagoValidado = true" /> -->
        </form>
      </div>
    </div>
  </template>
  
  <script>
  //import PaypalVue from '@/components/PaypalVue.vue';
  import axios from 'axios';
  
  export default {
    name: 'CheckoutVue',
    components: {
      //PaypalVue
    },
    data() {
      return {
        name: '',
        address: '',
        email: '',
        carrito: JSON.parse(localStorage.getItem('cart')) || [],
        pagoValidado: false, // Nueva propiedad para controlar el estado del pago
      };
    },
    computed: {
      totalAmount() {
        return this.carrito.reduce((total, producto) => total + producto.price * producto.quantity, 0);
      }
    },
    methods: {
      async handleCheckout() {
        if (!this.pagoValidado) {
          alert('Debes realizar el pago antes de finalizar la compra.');
          return; // No continúa si el pago no está validado
        }
  
        if (this.name && this.address && this.email) {
          try {
            await axios.post('http://localhost:3000/api/email/enviar-compra', {
              nombre: this.name,
              email: this.email,
              productos: this.carrito.map(producto => ({
                title: producto.title,
                quantity: producto.quantity,
                price: producto.price,
              })),
              total: this.totalAmount,
            });
            
            alert('Compra realizada con éxito. Revisa tu correo.');
            localStorage.removeItem('cart');
            this.carrito = [];
          } catch (error) {
            console.error('Error al enviar correo:', error.response?.data || error.message);
            alert('Hubo un error al realizar la compra. Intenta nuevamente.');
          }
        } else {
          alert('Por favor completa todos los campos');
        }
      }
    }
  };
  </script>
  
  <style scoped>
  .checkout {
    padding: 20px;
    font-family: Arial, sans-serif;
  }
  
  .cart-summary {
    margin-bottom: 20px;
  }
  
  .product-item {
    display: flex;
    justify-content: space-between;
    padding: 10px;
    background-color: #f9f9f9;
    margin-bottom: 10px;
  }
  
  .product-image {
    width: 50px;
    height: 50px;
    object-fit: cover;
  }
  
  .product-details {
    flex-grow: 1;
    margin-left: 10px;
  }
  
  .total {
    font-size: 18px;
    font-weight: bold;
    margin-top: 10px;
  }
  
  .checkout-form {
    background-color: #f1f1f1;
    padding: 20px;
    border-radius: 5px;
    margin-top: 20px;
  }
  
  .checkout-form label {
    display: block;
    margin-bottom: 5px;
  }
  
  .checkout-form input {
    width: 100%;
    padding: 10px;
    margin-bottom: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }
  
  .checkout-btn {
    width: 100%;
    padding: 10px;
    background-color: #1286CE;
    color: white;
    border: none;
    border-radius: 5px;
    font-size: 16px;
    font-family: Montserrat;
    font-weight: 800;
    cursor: pointer;
  }
  
  .checkout-btn:hover {
    background-color: white;
    color: #1286CE;
    border: 1px solid;
    transform: scale(1.05);
  }
  
  .paypal {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 10px;
  }
  </style>
  
  
  