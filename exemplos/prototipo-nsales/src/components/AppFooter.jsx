import React from 'react'
import { CFooter } from '@coreui/react'
import config from '../prototipo.config'

const AppFooter = () => (
  <CFooter className="px-4 small">
    <div>
      Protótipo {config.sigla} · {config.cliente} · Altis Lab+
    </div>
    <div className="ms-auto text-body-secondary">
      Layout base:{' '}
      <a href="https://github.com/coreui/coreui-free-react-admin-template" target="_blank" rel="noopener noreferrer">
        CoreUI Free React
      </a>{' '}
      (MIT)
    </div>
  </CFooter>
)

export default React.memo(AppFooter)
