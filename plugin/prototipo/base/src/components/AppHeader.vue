<script setup>
import { onMounted, ref } from 'vue'
import { useColorModes } from '@coreui/vue'

import AppBreadcrumb from '@/components/AppBreadcrumb.vue'
import { useSidebarStore } from '@/stores/sidebar.js'
import { usePerfilStore } from '@/stores/perfil.js'
import config from '@/prototipo.config'

const headerClassNames = ref('mb-4 p-0')
const { colorMode, setColorMode } = useColorModes('altis-prototipo-tema')
const sidebar = useSidebarStore()
const perfil = usePerfilStore()

onMounted(() => {
  document.addEventListener('scroll', () => {
    headerClassNames.value = document.documentElement.scrollTop > 0 ? 'mb-4 p-0 shadow-sm' : 'mb-4 p-0'
  })
})
</script>

<template>
  <CHeader position="sticky" :class="headerClassNames">
    <CContainer class="border-bottom px-4" fluid>
      <CHeaderToggler @click="sidebar.toggleVisible()" style="margin-inline-start: -14px" aria-label="Menu">
        <CIcon icon="cil-menu" size="lg" />
      </CHeaderToggler>
      <span class="ms-2 fw-semibold d-none d-md-inline">{{ config.projeto }}</span>
      <CHeaderNav class="ms-auto align-items-center gap-2">
        <label for="perfil-simulado" class="small text-body-secondary d-none d-sm-inline mb-0">Perfil</label>
        <CFormSelect
          id="perfil-simulado"
          size="sm"
          class="w-auto"
          :model-value="perfil.atual"
          title="Perfil simulado no protótipo"
          @update:model-value="perfil.trocar"
        >
          <option v-for="p in config.perfis" :key="p" :value="p">{{ p }}</option>
        </CFormSelect>
        <CDropdown variant="nav-item" placement="bottom-end">
          <CDropdownToggle :caret="false" aria-label="Tema">
            <CIcon v-if="colorMode === 'dark'" icon="cil-moon" size="lg" />
            <CIcon v-else icon="cil-sun" size="lg" />
          </CDropdownToggle>
          <CDropdownMenu>
            <CDropdownItem :active="colorMode === 'light'" as="button" type="button" @click="setColorMode('light')">
              <CIcon class="me-2" icon="cil-sun" size="lg" /> Claro
            </CDropdownItem>
            <CDropdownItem :active="colorMode === 'dark'" as="button" type="button" @click="setColorMode('dark')">
              <CIcon class="me-2" icon="cil-moon" size="lg" /> Escuro
            </CDropdownItem>
          </CDropdownMenu>
        </CDropdown>
      </CHeaderNav>
    </CContainer>
    <CContainer class="px-4" fluid>
      <AppBreadcrumb />
    </CContainer>
  </CHeader>
</template>
