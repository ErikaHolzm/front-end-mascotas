<template>
    <div>
      <section class="slider">
        <article class="slider-cont">
          <div class="contenedor">
            <h3 class="contenedor__titulo">Bienvenido a EUDAMÓN</h3>
            <p class="contenedor__texto">
              Aquí encontrarás todo para tu mascota.
              alimentación, complementos, productos sanitarios.
              ¡Mucho más!
            </p>
          </div>
          <img src="@/assets/Home/dogs.svg" alt="dogs" />
        </article>
      </section>
  
      <div></div>
      <div></div>
      <OfertasVue/>
      <MarcasVue/>
    </div>
  </template>
  
 

<script>
import OfertasVue from '@/components/OfertasVue.vue';
import MarcasVue from '@/components/MarcasVue.vue';

export default {
    name: 'HomeVue',
    components: {
        OfertasVue,
        MarcasVue
    },
    data(){
        return{
            
        }
    },
}
</script>
<style scoped>
@keyframes show{
    from {
        opacity: 0;
        scale: 25%;
    }
    to{
        opacity: 1;
        scale: 100%;
    }
}
.contenedor {
    animation: show 1s ease forwards; /* animación tradicional */
    view-timeline-name: --image;
    view-timeline-axis: block;
    animation-timeline: --image;
    animation-name: show;
    animation-fill-mode: both;
}

@keyframes show{
    from {
        opacity: 0;
        scale: 25%;
    }
    to{
        opacity: 1;
        scale: 100%;
    }
}
img {
    animation: show 1s ease forwards;
    max-width: 100%;
}

@keyframes show {
    from { opacity: 0; transform: scale(0.25); }
    to { opacity: 1; transform: scale(1); }
}

.slider{
    max-width: 1398px;
    display: flex;
}
.slider-cont{
    display: flex;
    background-image: url("@/assets/Home/img-fundo.svg");

    width: 100%;
    min-height: 400px;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    align-content: center;
    padding: 20px 15px;
    min-width: 200px;
}
.contenedor{
    width: 100%;
    max-width: 500px;
    height: 200px;
    background-color: rgb(92, 181, 223);
    border-radius: 20px;
}
.contenedor__titulo{
    display: flex;
    font-size: 30px;
    font-family: Montserrat;
    color: white;
    font-weight: 500;
    justify-content: center;
}
.contenedor__texto{
    font: 18px;
    font-family: Montserrat;
    left: 2%;
    font-weight: 500;
    color: white;
    text-align: center;
}
.img__1{
    max-width: 1398px;
    display: flex;
}
</style>