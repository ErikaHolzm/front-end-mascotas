<template>
    <div>
      <div ref="paypalContainer"></div>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    name: "PaypalButton",
    mounted() {
             // Comprueba si ya existe el SDK en el documento
            if (!document.querySelector('script[src*="paypal.com/sdk/js"]')) {
             const script = document.createElement('script');
             script.src = "https://www.paypal.com/sdk/js?client-id=AVVWHNjncQZ49avsbSkrd0KNuOkpjWFogXa4vVdMNJAJEz2_809hapqUPYM9N1eLuA5CnkXGzg2yiE3y&components=buttons";
                script.onload = this.initPayPal;
             document.head.appendChild(script);
             } else {
             this.initPayPal();
             }
            },

    methods: {
      initPayPal() {
        window.paypal.Buttons({
          createOrder: async () => {
            const { data } = await axios.post("http://localhost:3000/api/paypal/create-order");
            return data.id;
          },
          onApprove: async (data) => {
            const { data: cap } = await axios.post("http://localhost:3000/api/paypal/capture-order", {
              orderID: data.orderID
            });
            console.log("Pago completado:", cap);
            alert("¡Pago exitoso!");
          },
          onError: (err) => {
            console.error("Error en el pago:", err);
            alert("Hubo un error con el pago.");
          }
        }).render(this.$refs.paypalContainer);  // ← aquí usamos el ref
      }
    }
  };
  </script>
  
  <style>
  /* Asegúrate de que el contenedor tenga tamaño visible */
  [ref="paypalContainer"],
  #paypal-button-container {
    min-height: 40px;
    width: 100%;
  }
  </style>
  
  

  <style scoped>
  #paypal-button-container {
    width: 100%;
    height: 50px; /* Ajusta según lo necesites */
  }
  
  
  </style>