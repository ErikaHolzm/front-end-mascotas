<template >
    <div class="contenedor">
        <div class="contenedor_imagen">
            <img src="./../assets/status-notfound-svgrepo-com.svg" class="imagen">
            </div>
        <h1 class="contenido">No se encontró la página</h1>
        
    </div>
    
    

</template>


<script>
export default {
    name: 'ErrorVue',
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
    margin: auto;
    min-height: 200px;
    max-width: 1200px;
    background-color: rgb(237, 237, 238);
    border-radius: 5px;
    margin-top: 100px;
    margin-bottom: 300px;
    align-items: center;
    box-shadow: 5px 5px 5px rgb(0, 0, 0);
    
}
.contenido{
    font-family: montserrat;
    font-weight: 600;
} 
.contenedor_imagen{
    display: flex;    
    margin: 20px;
    flex-wrap: wrap;
}
.imagen{
    width: 100px; 
    
}
</style>