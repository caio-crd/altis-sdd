<template>
  <CAlert color="warning" class="py-2 small d-flex align-items-center gap-2">
    <CIcon icon="cil-warning" />
    <span>
      <strong>Protótipo para validação.</strong> Os dados são fictícios e ficam só neste navegador; nada é gravado em
      sistema. Itens marcados <ADefinir /> ainda não foram definidos na especificação.
    </span>
  </CAlert>
</template>

<script setup>
import ADefinir from '@/components/ADefinir.vue'
</script>
