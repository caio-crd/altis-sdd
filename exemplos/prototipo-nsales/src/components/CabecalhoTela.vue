<!-- Título da tela com os requisitos da rota (vindos de telas.js) e espaço para ações. -->
<template>
  <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
    <div>
      <h1 class="h4 mb-1">{{ titulo || route.name }}</h1>
      <RefRequisito v-if="requisitos.length" :ids="requisitos" />
    </div>
    <div class="d-flex flex-wrap gap-2"><slot /></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import RefRequisito from '@/components/RefRequisito.vue'

defineProps({ titulo: { type: String, default: '' } })
const route = useRoute()
const requisitos = computed(() => route.meta.requisitos || [])
</script>
