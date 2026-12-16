<script setup>
import config from '@/prototipo.config'
</script>

<template>
  <CFooter class="px-4 small">
    <div>Protótipo {{ config.sigla }} · {{ config.cliente }} · Altis Lab+</div>
    <div class="ms-auto text-body-secondary">
      Layout base: <a href="https://github.com/coreui/coreui-free-vue-admin-template" target="_blank" rel="noopener">CoreUI Free Vue</a> (MIT)
    </div>
  </CFooter>
</template>
