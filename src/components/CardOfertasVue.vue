<template >
    <section>
        <router-link :to="`detalles/${cont.id}`" class="card-link">
        <article class="again" >
            <div class="cont__imagenes">
                <img :src="cont.image" class="card__image">
            </div>
            <div class="textos">
                <p class="card__nombre">
                    {{ cont.title }}
                </p>

                <h3 class="card__precio">
                    R$ {{ cont.price }}
                </h3>
                <h3 class="card__precio__viejo">
                    R$ 7,50
                </h3>
            </div>
        </article>
        </router-link>
    </section>
</template>


<script>


export default {
    props: {
        cont: Object
    }
}

</script>

<style scoped>
.card-link{
    text-decoration: none;
    color: inherit;
}
.textos{
    display: flex;
    flex-direction: column;
    margin: auto;   
    padding: 10px;
    width: fit-content;
    
    
}
.card__precio__viejo{
    display: flex;
    font-size: 13px;
    margin: 0;
    font-family: Montserrat;
    color: rgb(247, 77, 77);
    text-decoration: line-through;
    font-weight: 500;
}
.card__precio{
    display: flex;
    font-size: 25px;
    height: 30px;
    margin: 0;
    font-family: Montserrat;
    font-weight: 500;
  
}
.again{
    display: flex;
    width: 300px;
    border-radius: 5px;
    border: 1px solid;
    border-color: rgb(156, 156, 156);
    margin: 5px;
    cursor: pointer;
    transition-duration: 0.3;
    transition-timing-function: ease-out;
    transition-delay: 0;
    height: 169px;
    
}
.again:hover{
    background-color: rgb(255, 255, 255);
    scale: 1.2;
}
.card__nombre{
    width: 140px;
    font-family: Montserrat;
    display: flex;
    font-size: 14px;
    margin: 0;
    background-color: rgb(255, 255, 255);
    height: 90px;
    
   
    
}

.card__image{
  width: 118px;
  height: 118px;
  display: flex;
  border-radius: 5px;
 
    
}
.cont__imagenes{
    object-fit: contain;
    padding: 5px;
    display: flex;
    border-radius: 5px;
    width: 100%;
    background-color: transparent;
    justify-content: left;
    align-items: center;
    

}
</style>