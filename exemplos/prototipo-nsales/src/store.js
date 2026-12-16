import { legacy_createStore as createStore } from 'redux'
import config from './prototipo.config'

// Estado do layout e o perfil simulado (as telas escondem ações ou dados conforme o perfil).
const inicial = { sidebarShow: true, sidebarUnfoldable: false, perfil: config.perfis[0] }

const reducer = (state = inicial, { type, ...rest }) => (type === 'set' ? { ...state, ...rest } : state)

export default createStore(reducer)
