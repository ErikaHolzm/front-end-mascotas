import { createApp } from 'vue'
import App from './App.vue'

import HomeVue from './pages/HomeVue.vue'
import ErrorVue from './pages/ErrorVue.vue'
import CatalogoVue from './pages/CatalogoVue.vue'
import DetallesProductVue from './pages/DetallesProductVue.vue'
import CheckoutVue from './pages/CheckoutVue.vue'

import { createRouter, createWebHashHistory } from 'vue-router'
import SobreNosotrosVue from './pages/SobreNosotrosVue.vue'

import ContactoVue from './pages/ContactoVue.vue'
import FormularioVue from './components/FormularioVue.vue'
import CarritoViewVue from './pages/CarritoViewVue.vue'

const routes = [
    {
        path: '/home', 
        component: HomeVue,
        props: route => ({ buscar: route.query.buscar || '' })  // Pasar 'buscar' como prop
    },
    {
        path: '/catalogo', 
        component: CatalogoVue,
        props: route => ({ buscar: route.query.buscar || '' })  // Pasar 'buscar' como prop
    }, 
    {
        path: '/detalles/:id', 
        component: DetallesProductVue, 
        name: "params"
    },
    {
       path: '/:pathMatch(.*)*', 
       component: ErrorVue
    },
    {
        path: '/sobreNosotros', 
        component: SobreNosotrosVue,
    },
    {
        path: '/contactanos', 
        component: ContactoVue,
    },
    {
        path: '/formulario', 
        component: FormularioVue,
    },
    {
        path: '/checkout',
        name: 'CheckoutVue',
        component: CheckoutVue
    },
    {
        path: '/carrito',
        name: 'CarritoViewVue',
        component: CarritoViewVue
    }

]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

const app = createApp(App).use(router);

app.use(router);
app.mount('#app');
