import { ViteReactSSG } from 'vite-react-ssg/single-page'
import { Landing } from './pages/Landing'
import './styles/tokens.css'
import './styles/global.css'

// vite-react-ssg en modo single-page: prerender del HTML en build + hidratación,
// sin react-router (una landing de una sola página no lo necesita).
export const createRoot = ViteReactSSG(<Landing />)
