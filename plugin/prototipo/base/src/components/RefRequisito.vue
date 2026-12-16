<!-- Mostra os IDs de requisito que a tela ou o bloco representa (rastreabilidade com o documento 05). -->
<template>
  <span class="d-inline-flex flex-wrap gap-1 align-middle">
    <CBadge v-for="id in lista" :key="id" color="info" class="text-white" :title="`Requisito ${id}`">{{ id }}</CBadge>
  </span>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ ids: { type: [String, Array], required: true } })
const lista = computed(() => (Array.isArray(props.ids) ? props.ids : [props.ids]))
</script>
