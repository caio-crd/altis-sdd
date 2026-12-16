import { ref } from 'vue'
import { defineStore } from 'pinia'
import config from '@/prototipo.config'

// Perfil simulado: as telas podem esconder ações ou dados conforme o perfil (ex.: permissões da spec).
export const usePerfilStore = defineStore('perfil', () => {
  const atual = ref(config.perfis[0])
  const trocar = (p) => (atual.value = p)
  return { atual, trocar }
})
