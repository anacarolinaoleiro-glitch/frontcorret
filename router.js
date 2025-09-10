import { createRouter, createWebHistory } from 'vue-router';
import Home from './views/Home.vue';
import Pacientes from './views/Pacientes.vue';
import Agendamentos from './views/Agendamentos.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/pacientes', component: Pacientes },
  { path: '/agendamentos', component: Agendamentos }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;