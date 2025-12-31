<template >
    <header>
        <section class="home">
            <nav class="home__cont">
                <div class="iconos1">
                    <router-link to="/home">
                        <img src="./../assets/Header/logo.png" class="logo">
                    </router-link>
                    <form class="buscador_cont"  @submit.prevent="actualizarBusqueda">
                        <input v-model="buscar" type="text" class="buscador" placeholder="Buscar"/>
                        <button class="boton-buscador" type="submit" >
                            <img src="./../assets/Header/Lupa.svg" class="lupa" >
                        </button>
                        
                    </form>
         
                </div>
                <div>

                </div>
                <div class="iconos">
                    <template v-if="usuario">
                      <div class="usuario-logueado">
                        <span class="saludo">Hola, {{ usuario.nombre }}</span>
                        <button class="cerrar-sesion" @click="logout">Cerrar sesión</button>
                      </div>
                    </template>
                    <template v-else>
                      <router-link to="/formulario" class="formu">
                        <button class="avatar">Iniciar sesión</button>
                      </router-link>
                    </template>
                  </div>
                  
                  
            </nav>
        </section>
        <section class="datos">
            <MenuComponentVue/>
        </section>

    </header>
</template>


<script>

import MenuComponentVue from './MenuComponentVue.vue';
export default {
    name: 'HeaderVue',
    components:{
        MenuComponentVue,
        
    },
    data(){
        return{
            buscar: "",
            usuario: null,
            token: null
            };
    },
    mounted() {
  this.token = localStorage.getItem("token");

  const userData = localStorage.getItem("user");
  if (userData) {
    this.usuario = JSON.parse(userData);
    console.log("Nombre usuario:", this.usuario.nombre); //  
  }
},


    methods: {
    actualizarBusqueda() {
      // Emitimos el valor del campo de búsqueda al componente padre
      this.$emit("update:buscar", this.buscar);
      this.$router.push('/catalogo')
    },
    logout() {
    localStorage.removeItem("user");
    this.usuario = null;
    this.$router.push("/home");
  },
   
 },
};

</script>
<style scoped>
    .formu{
        display: flex;
        text-decoration: none;
    }
    .buscador_cont{
        display: flex;
        width: 100%;
        justify-content: space-evenly;
        align-items: center;
        align-content: center;
    }
    .home{
    background-color: rgb(95, 199, 240);
    height: 88px;
    display: flex;
    flex-wrap: wrap;
    align-content: center;
    width: 100%;
    margin: auto;

    
    }
    .datos{
        background-color: #1286CE;
        width: 100%;
   
    }
    .boton-buscador{
        display: flex;
        border: #ffffff;
        cursor: pointer;
        background-color: transparent;
        
    
    }
    .home__cont{
        width: 100%;
        max-width: 1398px;
        margin: auto;
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        
    }
    
    .iconos1{
        display: flex;
        width: 100%;
        align-items: center;
        min-width: 300px;
        height: 59px;
        max-width: 800px;
        justify-content: space-evenly;
        
    }
    .logo{
        width: 62px;
        height: 59px;
        display: flex;
        margin: 10px;
        
    }
    .buscador{
        font-family: Montserrat;
        width: 100%;
        height: 40px;
        display: flex;
        border-radius: 5px;
        font-size: 17px;
        text-transform: capitalize;
        font-weight: 700;
        
        border: 1px;
        max-width: 500px;
        font-weight: 850;
        transition: width 0.5s ease-in;
        
    }
    .buscador:focus{
        width: 50%;
    }
    
    .iconos{
      display: flex;
      align-items: center;
      justify-content: space-around;
      gap: 15px;
     
    
    }
    .avatar{
        height: 44px;
        width: 140px;
        display: flex;
        align-items: center;
        font-size: 17px;
        font-weight: 800;
        font-family: Montserrat;
        background-color: white;
        justify-content: center;
        cursor: pointer;
        border-radius: 10px;
        border: 1px solid;
        border-color: rgb(31, 118, 231);
        background-color: #1286CE;
        color: aliceblue;
    }
    .avatar:hover{
        background-color: #ffffff;
        transform: rotate(-10deg);
        color: #3974f3;
         

    }
    .lupa{
        width: 68px;
        height: 40px;
        background-color: #4074e6;
        border-radius: 5px;
      

    }
    .lupa:hover{
        background-color: #2a5dca;
    }
    .usuario-logueado {
        display: flex;
        align-items: center;
        gap: 10px;
        background-color: #1286CE;
        padding: 5px 10px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
      }
      
      .saludo {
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
        transition: background-color 0.3s;
      }
      
      .cerrar-sesion:hover {
        background-color: #ff1a1a;
      }
      
   
 
    @media only screen and (max-width: 800px) {
        .iconos{
            display: none;
            
        }
      
    }
</style>