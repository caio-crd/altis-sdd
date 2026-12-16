<script setup>
import { onBeforeMount } from 'vue'
import { useColorModes } from '@coreui/vue'

const { isColorModeSet, setColorMode } = useColorModes('altis-prototipo-tema')

onBeforeMount(() => {
  if (!isColorModeSet()) setColorMode('light')
})
</script>

<template>
  <router-view />
</template>

<style lang="scss">
@use 'styles/style';
</style>
