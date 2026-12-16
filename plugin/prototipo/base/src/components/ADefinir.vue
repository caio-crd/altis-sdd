<!-- Marca na tela uma lacuna da spec: o protótipo não inventa o que a especificação não diz. -->
<template>
  <CBadge color="secondary" shape="rounded-pill" class="a-definir" :title="motivo || 'Não definido na especificação'">
    A definir<template v-if="motivo">: {{ motivo }}</template>
  </CBadge>
</template>

<script setup>
defineProps({ motivo: { type: String, default: '' } })
</script>

<style scoped>
.a-definir {
  font-weight: 500;
  border: 1px dashed currentColor;
}
</style>
