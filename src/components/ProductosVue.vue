<template>
    <div class="card">
        <router-link class="card_link" :to="`detalles/${datos.id}`"> 
        <div class="card__stock">
            <div :class= "datos.id < 10 ? 'card__stock__image' : 'card__stock__image card__stock__image--rojo'"> 
                <img src="./../assets/ProductosVue/Vector 11.svg" v-if="datos.id < 10">
                <img src="./../assets/ProductosVue/Vector.svg" v-else>
            </div>
                 <h3 :class="datos.id < 10 ? 'card__stock__texto' : 'card__stock__texto card__stock__texto--rojo'">
                    {{ datos.id < 10 ? "in stock" : "check availibity" }} <!-- cambiar datos id por datos stock -->
                </h3>
        </div>

            <div class="img1">
                <img :src="datos.image" alt="" class="card__image"/>
            </div>  
        <p class="card__nombre">
            {{ datos.title }}
        </p>
        <h3 class="pedigree">
            Pedigree
        </h3>
        <div class="precios">
            <h3 class="card__precio">
                R${{ datos.price.toFixed(2) }}
            </h3>
            <h3 class="descuento">
            40% OFF
            </h3>
        </div>
        <h3 class="card__precio-viejo">
            R$ 15, 50
        </h3>
        </router-link>
        
    </div>
</template>


<script>
export default{
    props: {
        datos: Object,
        
    }
}

</script>

<style scoped>
.card_link{
    text-decoration: none;
}
.card{
    width: 261px;
    height: 444px;
    background-color: rgb(255, 255, 255);
    font-family: Montserrat;
    padding: 0px 25px 25px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    cursor: pointer;
    transition-duration: 0.2s;
    transition-timing-function: ease-out;
    transition-delay: 0;
    box-shadow: 2px 2px 5px rgb(158, 157, 157);
    justify-content: space-between;
    margin: 10px 10px ;
    border-radius: 5px;
    
    
}
.card:hover{
   background-color: rgb(255, 255, 255);
   scale: 1.1;
}
.card__stock__texto{
    font-size: 10px;
    margin-left: 5px;
    color: #78A962;
    
}
.card__stock__texto--rojo{
    color: #cb4d3f;
}
.card__nombre{
    height: 60px;
    
}
.card__stock{
    background-color: rgb(255, 255, 255);
    width: 100%;
    display: flex;
    height: 15px;
    align-items: center;
    
    
}
.card__stock__image{
    border-radius: 50%;
    background-color: #78A962;
    width: 11px;
    height: 11px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.card__stock__image--rojo{
    background-color:  #cb4d3f;
 
}
.img1{
    object-fit: contain;
    width: 100%;
    width: 260px;
    height: 220px;
    display: flex;
    justify-content: center;
    align-items: center;
    justify-content: center;
}
.card__image{
    width: 180px;
    height: 200px;
    display: flex;
    margin: auto;
    
}
.precios{
    display: flex;
    flex-direction: row;
    gap: 15px;
    align-items: center;
    background-color: rgb(255, 255, 255);
   
}
.card__precio{
    font-size: 18px;
    color: black;
    width: 82px;
    height: 22px;
    display: flex;
    
}
.card__precio-viejo{
    text-align: left;
    font-size: 12px;
    color: rgb(240, 73, 73);
    text-decoration: line-through;
    width: 55px;
    height: 15px;
}
.pedigree{
    color: rgb(129, 129, 129);
    font-size: 10px;
    font-family: Montserrat;
    font-weight: inherit;
    font-style: italic;
    text-decoration: underline;
    width: 59px;
    height: 16px;
}
.descuento{
    font-size: 12px;
    color: white;
    background-color: rgb(71, 142, 248);
    width: 60px;
    height: 21px;
    display: flex;
    justify-content: center;
    align-items: center;
}

</style>
