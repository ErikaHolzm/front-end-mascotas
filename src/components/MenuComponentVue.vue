<template>
  <div id="allTheNav" class="allTheNav">
    <!-- Navbar superior -->
    <nav id="navigator" class="navbar" :class="{ navbaropen: opened }">
      <!-- Ícono del menú (solo visible en móvil) -->
      <span v-if="!opened" class="sandwich" @click="opened = true">
        <div class="bar" :class="{ topopen: opened }"></div>
        <div class="bar" :class="{ midopen: opened }"></div>
        <div class="bar" :class="{ botopen: opened }"></div>
      </span>

      <!-- Menú horizontal (visible solo en escritorio) -->
      <div class="contenedor_menu">
        <ul class="navbar-nav"  >
          <li><router-link to="/catalogo">Tienda</router-link></li>
          <li><router-link to="/sobreNosotros">Sobre nosotros</router-link></li>
          <li><router-link to="/contactanos">Contactanos</router-link></li>
        </ul>
      </div>
    </nav>

    <!-- Menú lateral (para móvil) -->
    <div id="side-menu" class="side-nav" :class="{ sidenavopen: opened }">
      <span class="open-slide">
        <div class="sandwich" @click="opened = false">
          <div class="bar" :class="{ topopen: opened }"></div>
          <div class="bar" :class="{ midopen: opened }"></div>
          <div class="bar" :class="{ botopen: opened }"></div>
        </div>
      </span>

      <div v-if="user" class="usuario-logueado">
        <span class="saludo">Hola, {{ user.nombre }}</span>  
        <button class="cerrar-sesion" @click="logout">Cerrar sesión</button>
      </div>
      
      
      
      
      <router-link to="/catalogo" @click="closeMenu">Tienda</router-link>
      <router-link to="/formulario" @click="closeMenu">Registrarse</router-link>
      <router-link to="/formulario" @click="closeMenu">Iniciar sesión</router-link>
      <router-link to="/contactanos" @click="closeMenu">Contáctanos</router-link>
      <router-link to="/sobreNosotros" @click="closeMenu">Sobre nosotros</router-link>



    </div>
  </div>
</template>
<script>
export default {
  name: "MenuComponentVue",
  data() {
    return {
      opened: false,
      user: null
    };
  },
  mounted() {
    const userJson = localStorage.getItem('user');
    if (userJson) {
      this.user = JSON.parse(userJson);
    }
  },
  methods: {
    logout() {
      localStorage.removeItem('user');
      this.user = null;
      this.opened = false;
      this.$router.push('/'); // Redirige al home u otra ruta
    }
  }
};
</script>


<style scoped>
.allTheNav {
  max-width: 1398px;
  width: 100%;
  margin: auto;
  display: flex;
  flex-wrap: wrap;
}

.contenedor_menu {
  display: flex;
  justify-content: center;
}

.navbar {
  height: 48px;
  width: 100%;
  flex-direction: column;
  background-color: #1286CE;
  display: flex;
  overflow: hidden;
  padding: 5px;
}

.navbaropen {
  background-color: #3b5998;
  overflow: hidden;
  height: 63px;
  margin-left: 250px;
}

.navbar-nav {
  display: block;
  min-width: 800px;
  position: relative;
  list-style: none;
  background-color: #1286CE;
  display: flex;
  justify-content: space-between;
  padding: 0;
}

.navbar-nav li {
  padding: 10px;
}

.navbar a {
  text-decoration: none;
  font-size: 20px;
  font-family: Montserrat;
  font-weight: 800;
  color: white;
}

.navbar a:hover {
  color: #000000;
}

.side-nav {
  height: 100%;
  width: 0px;
  position: fixed;
  z-index: 1;
  top: 0;
  left: 0;
  background-color: #111;
  opacity: 0.9;
  overflow-x: hidden;
  padding-top: 60px;
  transition: 0.3s;
}

.sidenavopen {
  width: 250px;
}

.side-nav a {
  padding: 10px 30px;
  text-decoration: none;
  font-size: 22px;
  color: #ccc;
  display: block;
  transition: 0.3s;
}

.side-nav a:hover {
  color: #fff;
}

.sandwich {
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  height: 30px;
  width: 40px;
  margin: 10px;
  padding: 5px;
  background: transparent;
  border: none;
  gap: 6px;
}

.bar {
  height: 4px;
  width: 100%;
  background-color: white;
  transition: all 0.3s ease;
  border-radius: 2px;
}

.midopen {
  opacity: 0;
  transform: scaleX(0);
  transition: all 0.3s ease;
}

.topopen {
  transform: translateY(10px) rotate(45deg);
  transition: all 0.3s ease;
}

.botopen {
  transform: translateY(-10px) rotate(-45deg);
  transition: all 0.3s ease;
}


.open-slide {
  display: flex;
  justify-content: flex-end;
  padding: 10px;
}
.usuario-logueado {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #333;
  padding: 10px 15px;
  border-radius: 5px;
  margin-top: 20px;
  width: 90%;
  max-width: 220px;
}

.saludo {
  color: #ffffff;
  font-weight: bold;
  font-size: 16px;
}

.cerrar-sesion {
  background-color: #ff4d4d;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.cerrar-sesion:hover {
  background-color: #ff1a1a;
}

/* Ocultar menú sandwich en escritorio */
@media only screen and (min-width: 800px) {
  .sandwich {
    display: none;
  }

  .navbar-nav {
    display: flex;
  }

  .side-nav {
    display: none !important;
  }
}

/* Ocultar menú escritorio en móvil */
@media only screen and (max-width: 799px) {
  .navbar-nav {
    display: none;
  }

  .sandwich {
    display: flex;
  }
}
</style>
