import React from 'react'
import { Link } from 'react-router-dom'
import {
  CCard, CCardBody, CCardHeader, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow,
} from '@coreui/react'
import telas from '../telas'
import config from '../prototipo.config'
import RefRequisito from '../components/RefRequisito'

// Roteiro de revisão: lista as telas, os requisitos que cada uma representa e o que o cliente deve conferir.
const Inicio = () => (
  <CCard className="mb-4">
    <CCardHeader className="fw-semibold">Roteiro de revisão — {config.projeto}</CCardHeader>
    <CCardBody>
      <p className="text-body-secondary">
        Percorra as telas na ordem abaixo. Cada uma indica os requisitos que representa e o que conferir. Anote dúvidas e
        ajustes por ID de requisito.
      </p>
      {telas.length ? (
        <CTable hover responsive className="border mb-0">
          <CTableHead color="light">
            <CTableRow>
              <CTableHeaderCell>Tela</CTableHeaderCell>
              <CTableHeaderCell>Módulo</CTableHeaderCell>
              <CTableHeaderCell>Requisitos</CTableHeaderCell>
              <CTableHeaderCell>O que revisar</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {telas.map((t) => (
              <CTableRow key={t.caminho}>
                <CTableDataCell>
                  <Link to={t.exemplo || t.caminho}>{t.nome}</Link>
                </CTableDataCell>
                <CTableDataCell>{t.modulo}</CTableDataCell>
                <CTableDataCell>
                  <RefRequisito ids={t.requisitos || []} />
                </CTableDataCell>
                <CTableDataCell>{t.revisar}</CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      ) : (
        <p className="mb-0">
          Nenhuma tela registrada ainda em <code>src/telas.js</code>.
        </p>
      )}
    </CCardBody>
  </CCard>
)

export default Inicio
