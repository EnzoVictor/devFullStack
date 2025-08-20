import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';
import ClientesPage from './components/ClientesPage.vue';
import ClienteForm from './components/ClienteForm.vue';

// 1. Defina as rotas
const routes = [
  // Rota para a lista de clientes
  { path: '/', component: ClientesPage },

  // Rota para o formulário de cadastro de um novo cliente
  { path: '/clientes/novo', component: ClienteForm },

  // Rota para o formulário de edição de um cliente existente
  { path: '/clientes/editar/:id', component: ClienteForm, props: true }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

const app = createApp(App);

app.use(router);


app.mount('#app');
