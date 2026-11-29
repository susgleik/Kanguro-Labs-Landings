import { createRoot } from 'react-dom/client'
import '../styles/tokens.css'
import '../styles/global.css'
import '../styles/trazo.css'
import './transitions.css'
import { Transitions } from './Transitions'

createRoot(document.getElementById('root')!).render(<Transitions />)
