<template>
    <footer>
        <section>
            <nav class="contenido1">
                <div class="contenedor__imagen">
                    <div class="logo">
                        <img src="./../assets/./Footer/1581543 1.svg" class="imagen">
                    </div>
                        <div class="direccion__cont">
                        <p class="direccion">MimosPet - CNPJ 00.000.000/0000-00 <br>
                            Av. x 0000 - 00º andar, Bairro x , Cidade x , 00000-00
        
                        </p>
                        </div>
                </div>
                
                <div class="contenido">

                    <a href="" class="PARRAFOS">
                        <div class="titulos_container">
                            <h3 class="titulos2">Atendimento </h3 > 
                            <p> Sentral de atendimento <br>
                                <br>
                            Tornse-se um membro da loja <br>
                                <br>
                            Preguntas frequentes
                            </p>   
                        </div>
                        
      
                        <div class="titulos_container">
                            <h3 class="titulos2">Redes Sociales</h3>
                            <div class="titulos3">
                                <img src="./../assets/Footer/image 10.svg" class="redes">
                                <img src="./../assets/Footer/image 11.svg" class="redes">
                                <img src="./../assets/Footer/image 12.svg" class="redes">
                            </div>
                            
                        </div>

                        <div class="titulos_container">
                            <h3 class="titulos2" >Política</h3>
                           <p > Política de privacidade <br>
                                <br>
                            Política de entrega e devolucao <br>
                                <br>
                            Política de Compra
                        </p>  
                        </div>
                        <div class="titulos_container">
                            <h3 class="titulos2">Institucional</h3>
                            <p> Empresa <br>
                                <br>
                                Quem Somos <br>
                                <br>
                                Apoiadores
                        </p>
                        </div>
                    
                       
                    </a>
                    
                  
                </div>
            </nav>
            
        </section>
    </footer>
</template>


<script>
export default {
    name: 'FooterVue',
    data(){
        return{
            
            }
    },
}

</script>

<style scoped>
.titulos3{
    display: flex;
    height: 100%;
    width: 190px;
    justify-content: left;
    margin-top: 17px;
    flex-direction: row;
    align-items: start;
    gap: 25px;
    
}
.titulos_container{
    display: flex;
    flex-direction: column;
    
}
.titulos2{
    display: flex;
    height: 25px;
    width: 190px;
    justify-content: start;
    align-content: center;
}
.titulos{
    display: flex;
    min-height: 25px;
    justify-content: space-between;
    align-items: center;
    align-content: center;
    margin: auto;
    flex-wrap: wrap;


    
    
}
.contenido1{
    display: flex;
    align-items: center;
    flex-direction: row;
    max-width: 1398px;
    width: 100%;
    border-top: 1px solid;
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
    margin: auto;
    flex-wrap: wrap;
}
.redes{
   width: 25px;
   height: 25px;
  
}
.logo{
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-family: Montserrat;
    background-color: rgb(67, 122, 243);
    height: 183px;
    width: 316px;
    padding: 5px;
    
}
.imagen{
    width: 200px;
    height: 170px;
    background-color: rgb(67, 122, 243);
    
}

h3{
    font-size: 18px;
    font-family: Montserrat;
    font-weight: 500;
   
}
p{
    font-size: 14px;
    font-family: Montserrat;
    color: rgb(95, 95, 95);
    display: flex;
    width: 190px;
    height: 86px;
    align-items: start;
    text-decoration: underline;
    
   
}
.contenido{
    height: 250px;
    max-width: 800px;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    align-content: start; 
    
    
}
.PARRAFOS{
    display: flex;
    flex-wrap: wrap;
    text-decoration: none;
    
}
.direccion{
    display: flex;
    height: 300px; 
    width: 371px;   
    padding: 5px;
    color: rgb(107, 107, 107);
    text-decoration: none;
    
}
.direccion__cont{
    display: flex;
    width: 371px;
    height: 34px;
    flex-direction: column;
   
    
}
.contenedor__imagen{
    display: flex;
    flex-direction: column;
    height: 300px;
    width: 390px;
    justify-content: center;
    align-items: center;
    
    
    
}

</style>

