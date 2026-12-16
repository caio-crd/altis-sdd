<template>
  <CCol :md="largo ? 6 : 3">
    <div class="small fw-semibold text-body-secondary">{{ rotulo }}</div>
    <div class="text-break">{{ valor || '—' }}</div>
  </CCol>
</template>

<script setup>
defineProps({ rotulo: String, valor: [String, Number], largo: Boolean })
</script>
