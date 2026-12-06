import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RECEPTION_ONLY } from './data'

if (RECEPTION_ONLY) document.title = 'Vinay & Riya · Wedding Reception'

createRoot(document.getElementById('root')).render(<App />)
