<template >
    <section>
        <article>
            <h2 class="marcas">Principales Marcas</h2>
            <div class="contenedor__imagenes">
                    
                    <img src="./../assets/Marcas/image 4.png" class="contenedor__imagenes">
                    <img src="./../assets/Marcas/image 3.png" class="contenedor__imagenes">
                    <img src="./../assets/Marcas/image 5.png" class="contenedor__imagenes">
                    <img src="./../assets/Marcas/image 6.png" class="contenedor__imagenes">
                    <img src="./../assets/Marcas/image 7.png" class="contenedor__imagenes">
                    <img src="./../assets/Marcas/image 8.png" class="contenedor__imagenes">
                    <img src="./../assets/Marcas/image 9.png" class="contenedor__imagenes">
            </div>
        </article>
    </section>
</template>

<style scoped>
.contenedor__imagenes{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 30px;
}
.marcas{
    display: flex;
    font-family: Montserrat;
    font-size: 25px;
    font-weight: 500;
    justify-content: center;
    width: 350px;
    padding: 30px;
}

</style>