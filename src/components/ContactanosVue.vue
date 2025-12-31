<template>
  <!-- Sección del formulario -->
  <section class="contact-form">
    <h1 class="contact-title">Contáctanos - Tienda de Mascotas</h1>
    <p class="contact-description">
      ¿Tienes preguntas? ¡Envíanos un mensaje y te responderemos pronto!
    </p>

    <!-- Formulario de contacto -->
    <form @submit.prevent="submitForm" aria-label="Formulario de contacto">
      <!-- Campo: Nombre -->
      <div class="form-group">
        <label for="name">Nombre</label>
        <input
          type="text"
          id="name"
          v-model="form.name"
          placeholder="Tu nombre"
          required
        />
      </div>

      <!-- Campo: Correo Electrónico -->
      <div class="form-group">
        <label for="email">Correo Electrónico</label>
        <input
          type="email"
          id="email"
          v-model="form.email"
          placeholder="Tu correo electrónico"
          required
        />
      </div>

      <!-- Campo: Mensaje -->
      <div class="form-group">
        <label for="message">Mensaje</label>
        <textarea
          id="message"
          v-model="form.message"
          rows="5"
          placeholder="Escribe tu mensaje aquí"
          required
        ></textarea>
      </div>

      <!-- Botón: Enviar -->
      <button type="submit" class="submit-button">Enviar Mensaje</button>
    </form>
  </section>
</template>

<script>
//import axios from "axios"; // Necesitamos axios para hacer peticiones HTTP

export default {
  data() {
    return {
      form: {
        name: "",
        email: "",
        message: ""
      }
    };
  },
  //methods: {
    async submitForm() {
      //try {
        // Realizamos la petición POST a tu backend
        //const response = await axios.post("http://localhost:3000/api/contactos/contactanos", this.form);

        
        // Si la respuesta es exitosa, mostramos el mensaje
        //alert(response.data.message);
        
        // Limpiamos el formulario
        this.form.name = "";
        this.form.email = "";
        this.form.message = "";
      //} catch (error) {
       // console.error("Error al enviar el formulario:", error);
       // alert("Hubo un error al enviar tu mensaje. Inténtalo de nuevo.");
      //}
   // }
  }
};
</script>

<style scoped>
/* Estilos generales del formulario */
.contact-form {
  max-width: 600px;
  margin: 50px auto;
  padding: 20px;
  background-color: #f0f9ff; /* Celeste claro */
  border: 1px solid #cce7ff; /* Azul claro */
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.contact-title {
  text-align: center;
  font-size: 2rem;
  color: #1e3a8a; /* Azul fuerte */
  margin-bottom: 10px;
  font-family: Montserrat;
}

.contact-description {
  text-align: center;
  color: #475569; /* Gris oscuro */
  margin: 20px;
  font-family: Montserrat;
}

.form-group {
  margin-bottom: 15px;
  display: flex;
  flex-wrap: wrap;
  font-family: Montserrat;
}

label {
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
  color: #1e3a8a; /* Azul fuerte */
  font-family: Montserrat;
}

input,
textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #93c5fd; /* Celeste medio */
  border-radius: 5px;
  font-size: 1rem;
  color: #334155; /* Gris oscuro */
  font-family: Montserrat;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #2563eb; /* Azul fuerte */
}

.submit-button {
  display: block;
  width: 100%;
  padding: 10px;
  background-color: #2563eb; /* Azul fuerte */
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
  font-family: Montserrat;
}

.submit-button:hover {
  background-color: #1e40af; /* Azul más oscuro */
}

/* Media queries para pantallas pequeñas */
@media (max-width: 768px) {
  .contact-form {
    max-width: 90%; /* Ajustar el ancho en dispositivos móviles */
    padding: 15px;
  }

  .contact-title {
    font-size: 1.5rem; /* Reducir tamaño del título */
  }

  .contact-description {
    font-size: 0.9rem; /* Reducir tamaño de la descripción */
    margin-bottom: 15px;
  }

  .form-group {
    flex-direction: column; /* Poner los elementos del formulario en columna */
    align-items: flex-start; /* Alinear los elementos al principio */
  }

  label {
    font-size: 1rem; /* Reducir tamaño de la fuente */
  }

  input,
  textarea {
    font-size: 0.9rem; /* Reducir tamaño de la fuente */
  }

  .submit-button {
    font-size: 0.9rem; /* Reducir tamaño de la fuente */
  }
}

/* Media queries para pantallas muy pequeñas, como teléfonos en modo vertical */
@media (max-width: 480px) {
  .contact-title {
    font-size: 1.3rem; /* Reducir más el título */
  }

  .contact-description {
    font-size: 0.85rem; /* Reducir aún más el tamaño */
  }

  .submit-button {
    padding: 12px; /* Aumentar el tamaño del botón */
    font-size: 1rem; /* Mantener tamaño de la fuente del botón */
  }
}
</style>

  
  
  