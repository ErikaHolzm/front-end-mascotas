<template>
    <section class="auth-section">
      <h1 class="auth-title">Acceso a la Tienda de Mascotas</h1>
      <p class="auth-description">
        Inicia sesión o regístrate para disfrutar de nuestros servicios.
      </p>
  
      <!-- Botones para alternar entre Login y Registro -->
      <div class="toggle-buttons">
        <button
          @click="modo = 'login'"
          :class="{ active: modo === 'login' }"
        >Iniciar sesión</button>
        <button
          disabled
          @click="modo = 'register'"
          :class="{ active: modo === 'register' }"
        >Registrarse</button>
      </div>
  
      <!-- Formulario de Inicio de Sesión -->
      <div v-if="modo === 'login'" class="form-wrapper">
        <h2 class="form-title">Iniciar Sesión</h2>
        <form @submit.prevent="login" aria-label="Formulario de inicio de sesión">
          <div class="form-group">
            <label for="login-email">Correo Electrónico</label>
            <input
              type="email"
              id="login-email"
              v-model="loginForm.email"
              placeholder="Tu correo electrónico"
              required
            />
          </div>
          <div class="form-group">
            <label for="login-password">Contraseña</label>
            <input
              type="password"
              id="login-password"
              v-model="loginForm.password"
              placeholder="Tu contraseña"
              required
            />
          </div>
          <button disabled type="submit" class="submit-button">Iniciar Sesión</button>
        </form>
      </div>
  
      <!-- Formulario de Registro -->
      <div v-if="modo === 'register'" class="form-wrapper">
        <h2 class="form-title">Registrarse</h2>
        <form @submit.prevent="register" aria-label="Formulario de registro">
          <div class="form-group">
            <label for="register-name">Nombre</label>
            <input
              type="text"
              id="register-name"
              v-model="registerForm.name"
              placeholder="Tu nombre"
              required
            />
          </div>
          <div class="form-group">
            <label for="register-email">Correo Electrónico</label>
            <input
              type="email"
              id="register-email"
              v-model="registerForm.email"
              placeholder="Tu correo electrónico"
              required
            />
          </div>
          <div class="form-group">
            <label for="register-password">Contraseña</label>
            <input
              type="password"
              id="register-password"
              v-model="registerForm.password"
              placeholder="Tu contraseña"
              required
            />
          </div>
          <button type="submit" class="submit-button">Registrarse</button>
        </form>
      </div>
    </section>
  </template>
  
  <script>
  import axios from "axios";
  
  export default {
    name: "FormularioVue",
    data() {
      return {
        // Variable para alternar entre 'login' y 'register'
        modo: "login",
        // Datos para formulario de inicio de sesión
        loginForm: {
          email: "",
          password: ""
        },
        // Datos para formulario de registro
        registerForm: {
          name: "",
          email: "",
          password: ""
        }
      };
    },
    methods: {
      async login() {
  try {
    console.log("🔄 login() arrancó");
    const response = await axios.post(
      "http://localhost:3000/api/login",
      this.loginForm
    );
    console.log("➡️ respuesta del backend:", response.data);

    // Si el backend envuelve en `result` lo usamos, si no, usamos directamente `response.data`
    const data = response.data.result ?? response.data;

    // Detectamos el nombre: puede venir como `nombre` o como `name`
    const nombreUsuario = data.nombre ?? data.name;
    const token = data.token;

    if (token && nombreUsuario) {
      // Guardar token
      localStorage.setItem("token", token);

      // Guardar usuario con el nombre detectado
      localStorage.setItem("user", JSON.stringify({ nombre: nombreUsuario }));

      console.log("✔️ Nombre recibido del backend:", nombreUsuario);
      alert("Inicio de sesión exitoso");
      this.$router.push("/home");
    } else {
      console.warn("⚠️ Faltan token o nombre en la respuesta:", data);
      alert("Error en la respuesta del servidor");
    }
  } catch (error) {
    console.error("❌ Error en inicio de sesión:", error.response || error);
    alert("Error al iniciar sesión. Revisa la consola para más detalles.");
  }
},


      async register() {
          // Verificar si la contraseña tiene al menos 6 caracteres
          if (this.registerForm.password.length < 6) {
            alert("La contraseña es muy corta. Debe tener al menos 6 caracteres.");
              return; // Evitar que el formulario se envíe
          }
        console.log("📤 Datos enviados desde el frontend:", this.registerForm);
        try {
        const response = await axios.post("http://localhost:3000/api/login/register", this.registerForm);
        console.log("Respuesta del servidor:", response.data);  // Añadir esto para ver la respuesta
    
        // Verifica que la respuesta contiene un resultado
        if (response.data.result) {
         alert("Registro exitoso");
          this.$router.push("/home");
        } else {
          alert(response.data.message || "Error en el registro");
      }
      } catch (error) {
         console.error("Error en registro:", error.response || error);
          alert("Error al registrarte. Revisa la consola para más detalles.");
  }
}

    }
  };
  </script>
  
  <style scoped>
  .auth-section {
    max-width: 800px;
    margin: 50px auto;
    padding: 20px;
    background-color: #f0f9ff;
    border: 1px solid #cce7ff;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    font-family: Montserrat, sans-serif;
  }
  .auth-title {
    text-align: center;
    font-size: 2rem;
    color: #1e3a8a;
    margin-bottom: 10px;
  }
  .auth-description {
    text-align: center;
    color: #475569;
    margin-bottom: 30px;
  }
  .toggle-buttons {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-bottom: 20px;
  }
  .toggle-buttons button {
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    background-color: #93c5fd;
    color: #1e3a8a;
    cursor: pointer;
    transition: background-color 0.3s;
  }
  .toggle-buttons button.active,
  .toggle-buttons button:hover {
    background-color: #2563eb;
    color: #fff;
  }
  .form-wrapper {
    background-color: #fff;
    padding: 20px;
    border: 1px solid #93c5fd;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  .form-title {
    text-align: center;
    font-size: 1.5rem;
    color: #1e3a8a;
    margin-bottom: 15px;
  }
  .form-group {
    margin-bottom: 15px;
    display: flex;
    flex-direction: column;
  }
  label {
    font-weight: bold;
    margin-bottom: 5px;
    color: #1e3a8a;
  }
  input {
    padding: 10px;
    border: 1px solid #93c5fd;
    border-radius: 5px;
    font-size: 1rem;
    color: #334155;
  }
  input:focus {
    outline: none;
    border-color: #2563eb;
  }
  .submit-button {
    width: 100%;
    padding: 10px;
    background-color: #2563eb;
    color: white;
    border: none;
    border-radius: 5px;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.3s;
    margin-top: 10px;
  }
  .submit-button:hover {
    background-color: #1e40af;
  }
  
  @media (max-width: 768px) {
    .auth-section {
      margin: 20px;
      padding: 15px;
    }
    .auth-title {
      font-size: 1.5rem;
    }
    .auth-description {
      font-size: 0.9rem;
    }
    .submit-button {
      font-size: 0.9rem;
    }
  }
  </style>
  