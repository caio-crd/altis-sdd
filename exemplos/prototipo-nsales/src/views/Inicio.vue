<!-- Roteiro de revisão: lista as telas, os requisitos que cada uma representa e o que o cliente deve conferir. -->
<template>
  <CCard class="mb-4">
    <CCardHeader class="fw-semibold">Roteiro de revisão — {{ config.projeto }}</CCardHeader>
    <CCardBody>
      <p class="text-body-secondary">
        Percorra as telas na ordem abaixo. Cada uma indica os requisitos que representa e o que conferir. Anote dúvidas e
        ajustes por ID de requisito.
      </p>
      <CTable v-if="telas.length" hover responsive class="border mb-0">
        <CTableHead color="light">
          <CTableRow>
            <CTableHeaderCell>Tela</CTableHeaderCell>
            <CTableHeaderCell>Módulo</CTableHeaderCell>
            <CTableHeaderCell>Requisitos</CTableHeaderCell>
            <CTableHeaderCell>O que revisar</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          <CTableRow v-for="t in telas" :key="t.caminho">
            <CTableDataCell><RouterLink :to="t.exemplo || t.caminho">{{ t.nome }}</RouterLink></CTableDataCell>
            <CTableDataCell>{{ t.modulo }}</CTableDataCell>
            <CTableDataCell><RefRequisito :ids="t.requisitos || []" /></CTableDataCell>
            <CTableDataCell>{{ t.revisar }}</CTableDataCell>
          </CTableRow>
        </CTableBody>
      </CTable>
      <p v-else class="mb-0">Nenhuma tela registrada ainda em <code>src/telas.js</code>.</p>
    </CCardBody>
  </CCard>
</template>

<script setup>
import telas from '@/telas'
import config from '@/prototipo.config'
import RefRequisito from '@/components/RefRequisito.vue'
</script>
