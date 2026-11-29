import { createRoot } from 'react-dom/client'
import '../styles/tokens.css'
import '../styles/global.css'
import './brand.css'
import { BrandKit } from './BrandKit'

createRoot(document.getElementById('root')!).render(<BrandKit />)
