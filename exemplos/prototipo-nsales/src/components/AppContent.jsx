import React, { Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { CContainer, CSpinner } from '@coreui/react'

import { routes } from '../routes'
import AvisoPrototipo from './AvisoPrototipo'

const NaoEncontrada = React.lazy(() => import('../views/NaoEncontrada'))

const AppContent = () => (
  <CContainer className="px-4" fluid>
    <AvisoPrototipo />
    <Suspense fallback={<CSpinner color="primary" />}>
      <Routes>
        {routes.map((route) => (
          <Route key={route.path} path={route.path} element={<route.element />} />
        ))}
        <Route path="/" element={<Navigate to="inicio" replace />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </Suspense>
  </CContainer>
)

export default React.memo(AppContent)
