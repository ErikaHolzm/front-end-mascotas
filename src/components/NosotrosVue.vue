<template >
    <section>
        <article>
            <div class="contenedor">
                <h2 class="contenido">
                    Somos una tienda de mascotas con productos de calidad apasionados por los animales.
                </h2>
    
            </div>
           
        </article>
        
    </section>
</template>


<script>
export default {
    name: 'NosotrosVue',
    data(){
        return{
            
            }
    },
}

</script>

<style scoped>
.contenedor{
    display: flex;
    justify-content: center;
    background-color: rgb(236, 234, 234);
    padding: 20px;
    flex-wrap: wrap;
    box-shadow: 5px 5px 5px rgb(0, 0, 0);
    margin: 100px;
}
.contenido{
    font-family: Montserrat;
    font-weight: 600;
}



</style>