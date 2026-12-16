import { createRouter, createWebHashHistory } from 'vue-router'

import DefaultLayout from '@/layouts/DefaultLayout.vue'
import telas from '@/telas'

// Hash history: o protótipo funciona em qualquer servidor estático e no arquivo único.
const routes = [
  {
    path: '/',
    name: 'Início',
    component: DefaultLayout,
    redirect: '/inicio',
    children: [
      { path: '/inicio', name: 'Roteiro de revisão', component: () => import('@/views/Inicio.vue') },
      ...telas.map((t) => ({
        path: t.caminho,
        name: t.nome,
        component: t.componente,
        meta: { requisitos: t.requisitos || [], revisar: t.revisar || '' },
      })),
    ],
  },
  { path: '/:pathMatch(.*)*', name: 'Não encontrada', component: () => import('@/views/NaoEncontrada.vue') },
]

export default createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
