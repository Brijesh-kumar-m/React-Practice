import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Welcome from './welcome.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Welcome name="Brijesh Maurya" title="Software Engineer" course="Computer Science" RollNo="25001009003" />
    <App />
  </StrictMode>,
)
