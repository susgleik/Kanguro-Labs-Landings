import { createRoot } from 'react-dom/client'
import '../styles/tokens.css'
import '../styles/global.css'
import '../styles/trazo.css'
import './dawn-options.css'
import { DawnOptions } from './DawnOptions'

createRoot(document.getElementById('root')!).render(<DawnOptions />)
