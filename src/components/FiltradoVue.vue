<template>
  <section class="contenedor__todo" :class="{ mobile: isMobile }">
    <!-- Botón tipo sandwich para móvil -->
    <div v-if="isMobile" class="contenedor__filtro" @click="toggleFiltro">
      <div class="contenedor_imagen">
        <img
          src="./../assets/MenuFiltrado/icon.svg"
          alt="Ícono de filtro de productos"
          class="icono_filtro"
        />
      </div>
    </div>

    <!-- Contenedor de filtros -->
    <article v-show="!isMobile || menuAbierto">
      <!-- Área de Filtro con Etiquetas Semánticas -->
      <div class="contenedor__filtro" aria-labelledby="buscar-productos">
        <div class="contenedor_buscador">
          <form>
            <div class="contenedor_filtros">
              <input
              id="buscar"
              v-model="buscar"
              placeholder="Buscar productos:"
              class="buscador1"
              type="text"
              aria-label="Buscar productos"
            />
              <button
                class="boton__buscador"
                type="button"
                aria-label="Buscar"
              >
                <img
                  src="./../assets/MenuFiltrado/iconfinder_search_322497 1.svg"
                  alt="Icono de búsqueda"
                  class="lupita"
                />
              </button>
            </div>
            
            
          </form>
        </div>
      </div>

      <!-- Sección de Especies -->
      <section class="contenedor_marcas">
        <div class="titulos">
          <h2 class="especies_titulo">Especies</h2>
        </div>
        <div class="inputs_marcas" role="group" aria-labelledby="especies">
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="perro"
              value="1"
              name="especie"
              v-model="localBody.especie"
            />
            <label for="perro">Perro</label>
          </div>
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="gato"
              value="2"
              name="especie"
              v-model="localBody.especie"
            />
            <label for="gato">Gato</label>
          </div>
          <div class="divisor_contenedor">
            <img
              src="./../assets/MenuFiltrado/divisor.png"
              alt=""
              class="divisor"
            />
          </div>
        </div>
      </section>

      <!-- Sección de Tamaño -->
      <section class="contenedor_marcas">
        <div class="titulos">
          <h2 class="especies_titulo">Raza</h2>
        </div>
        <div class="inputs_marcas" role="group" aria-labelledby="especies">
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="grande"
              value="1"
              name="tamano_perro"
              v-model="localBody.tamano_perro"
            />
            <label for="grande">Grande</label>
          </div>
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="mediano"
              value="0"
              name="tamano_perro"
              v-model="localBody.tamano_perro"
            />
            <label for="mediano">Mediano</label>
          </div>
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="chico"
              value="3"
              name="tamano_perro"
              v-model="localBody.tamano_perro"
            />
            <label for="chico">Chico</label>
          </div>
          <div class="divisor_contenedor">
            <img
              src="./../assets/MenuFiltrado/divisor.png"
              alt=""
              class="divisor"
            />
          </div>
        </div>
      </section>

      <!-- Sección de Edad -->
      <section class="contenedor_marcas">
        <div class="titulos">
          <h2 class="especies_titulo">Tamaño</h2>
        </div>
        <div class="inputs_marcas" role="group" aria-labelledby="especies">
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="cachorro"
              value="1"
              name="edad"
              v-model="localBody.edad"
            />
            <label for="cachorro">Cachorro</label>
          </div>
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="adulto"
              value="0"
              name="edad"
              v-model="localBody.edad"
            />
            <label for="adulto">Adulto</label>
          </div>
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="anciano"
              value="3"
              name="edad"
              v-model="localBody.edad"
            />
            <label for="anciano">Anciano</label>
          </div>
          <div class="divisor_contenedor">
            <img
              src="./../assets/MenuFiltrado/divisor.png"
              alt=""
              class="divisor"
            />
          </div>
        </div>
      </section>

      <!-- Sección de Precio -->
      <section class="contenedor_marcas">
        <div class="titulos">
          <h2 class="especies_titulo">Precio</h2>
        </div>
        <div class="inputs_marcas" role="group" aria-labelledby="especies">
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="precio1"
              value="5-20"
              name="price"
              v-model="localBody.price"
            />
            <label for="precio1">De U$5 a $U20</label>
          </div>
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="precio2"
              value="30-60"
              name="price"
              v-model="localBody.price"
            />
            <label for="precio2">De U$30 a $60</label>
          </div>
          <div class="checkboxs">
            <input
              class="checkbox_sola"
              type="radio"
              id="precio3"
              value="80-100"
              name="price"
              v-model="localBody.price"
              
            />
            <label for="precio3">De U$80 a $100</label>
          </div>
          <div class="divisor_contenedor">
            <img
              src="./../assets/MenuFiltrado/divisor.png"
              alt=""
              class="divisor"
            />
          </div>
        </div>
      </section>
    </article>
  </section>
</template>

<script>
export default {
  name: "FiltradoVue",
  props: {
    body: {
      type: Object,
      required: true,
    },
  },
  
  data() {
    return {
      isMobile: false,
      menuAbierto: false,
      localBody: { ...this.body },
      buscar: ""
    };
    
  },
 

  methods: {
    toggleFiltro() {
      this.menuAbierto = !this.menuAbierto;
    },
    verificarVista() {
      this.isMobile = window.innerWidth < 768;
      if (!this.isMobile) {
        this.menuAbierto = false;
      }
    },
  },
  mounted() {
    this.verificarVista();
    window.addEventListener("resize", this.verificarVista);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.verificarVista);
  },
  watch: {
  localBody: {
    handler(nuevoValor) {
      this.$emit("update:body", nuevoValor); // emití los filtros al padre
    },
    deep: true,
  },
  buscar(newVal) {
    this.$emit("update:buscar", newVal);
  },
},

};
</script>

<style scoped>
/* Estilos proporcionados anteriormente */
.divisor_contenedor {
  display: flex;
  justify-content: center;
}
.divisor {
  width: 250px;
}
.contenedor__todo {
  display: flex;
  flex-wrap: wrap;
  background-color: white;
  width: 300px;
  height: 100%;
}
.lupita {
  cursor: pointer;
  width: 15px;
}
.boton__buscador {
  border-radius: 5px;
  height: 30px;
  width: 30px;
}
.icono_filtro {
  width: 25px;
  cursor: pointer;
}
.inputs_marcas {
  display: flex;
  flex-direction: column;
  font-family: Montserrat;
  gap: 15px;
}
.especies_titulo{
  font-size: 19px;
  font-family: Montserrat;
  font-weight: 500;
  color: rgb(71, 71, 71);
}
.contenedor_filtros{
  display: flex;
  justify-content: space-evenly;
  margin-top: 20px;
  align-items: center;
}
.checkboxs {
  display: flex;
  gap: 5px;
}
.checkbox_sola {
  cursor: pointer;
}
.buscador1 {
  height: 23px;
  font-family: Montserrat;
  font-weight: 500;
  width: 150px;
  border: none;
}
@media (max-width: 768px) {
  .contenedor__todo {
    display: none;
  }
  .contenedor__todo.mobile {
    display: flex;
  }
}
</style>
