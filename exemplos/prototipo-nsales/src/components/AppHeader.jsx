import React, { useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  CContainer, CDropdown, CDropdownItem, CDropdownMenu, CDropdownToggle, CFormSelect, CHeader, CHeaderNav,
  CHeaderToggler, useColorModes,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilMenu, cilMoon, cilSun } from '@coreui/icons'

import AppBreadcrumb from './AppBreadcrumb'
import config from '../prototipo.config'

const AppHeader = () => {
  const headerRef = useRef()
  const { colorMode, setColorMode } = useColorModes('altis-prototipo-tema')
  const dispatch = useDispatch()
  const sidebarShow = useSelector((state) => state.sidebarShow)
  const perfil = useSelector((state) => state.perfil)

  useEffect(() => {
    const aoRolar = () =>
      headerRef.current && headerRef.current.classList.toggle('shadow-sm', document.documentElement.scrollTop > 0)
    document.addEventListener('scroll', aoRolar)
    return () => document.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <CHeader position="sticky" className="mb-4 p-0" ref={headerRef}>
      <CContainer className="border-bottom px-4" fluid>
        <CHeaderToggler
          aria-label="Menu"
          onClick={() => dispatch({ type: 'set', sidebarShow: !sidebarShow })}
          style={{ marginInlineStart: '-14px' }}
        >
          <CIcon icon={cilMenu} size="lg" />
        </CHeaderToggler>
        <span className="ms-2 fw-semibold d-none d-md-inline">{config.projeto}</span>
        <CHeaderNav className="ms-auto align-items-center gap-2">
          <label htmlFor="perfil-simulado" className="small text-body-secondary d-none d-sm-inline mb-0">
            Perfil
          </label>
          <CFormSelect
            id="perfil-simulado"
            size="sm"
            className="w-auto"
            title="Perfil simulado no protótipo"
            value={perfil}
            onChange={(e) => dispatch({ type: 'set', perfil: e.target.value })}
          >
            {config.perfis.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </CFormSelect>
          <CDropdown variant="nav-item" placement="bottom-end">
            <CDropdownToggle caret={false} aria-label="Tema">
              <CIcon icon={colorMode === 'dark' ? cilMoon : cilSun} size="lg" />
            </CDropdownToggle>
            <CDropdownMenu>
              <CDropdownItem active={colorMode === 'light'} as="button" type="button" onClick={() => setColorMode('light')}>
                <CIcon className="me-2" icon={cilSun} size="lg" /> Claro
              </CDropdownItem>
              <CDropdownItem active={colorMode === 'dark'} as="button" type="button" onClick={() => setColorMode('dark')}>
                <CIcon className="me-2" icon={cilMoon} size="lg" /> Escuro
              </CDropdownItem>
            </CDropdownMenu>
          </CDropdown>
        </CHeaderNav>
      </CContainer>
      <CContainer className="px-4" fluid>
        <AppBreadcrumb />
      </CContainer>
    </CHeader>
  )
}

export default AppHeader
