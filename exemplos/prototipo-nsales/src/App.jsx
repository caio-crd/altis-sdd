import React, { Suspense, useEffect } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { CSpinner, useColorModes } from '@coreui/react'
import './scss/style.scss'

import DefaultLayout from './layout/DefaultLayout'

// Hash router: o protótipo funciona em qualquer servidor estático e no arquivo único.
const App = () => {
  const { isColorModeSet, setColorMode } = useColorModes('altis-prototipo-tema')

  useEffect(() => {
    if (!isColorModeSet()) setColorMode('light')
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <HashRouter>
      <Suspense fallback={<div className="pt-3 text-center"><CSpinner color="primary" variant="grow" /></div>}>
        <Routes>
          <Route path="*" element={<DefaultLayout />} />
        </Routes>
      </Suspense>
    </HashRouter>
  )
}

export default App
