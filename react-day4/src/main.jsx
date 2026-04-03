import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Counter from './components/components.jsx'
import './index.css'
import App from './App.jsx'
import Welcome from './welcome.jsx'
import NameInput from './NameInput.jsx'
import CountApp from './components/counterApp.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Welcome name="Brijesh Maurya" title="Software Engineer" course="Computer Science" RollNo="25001009003" />

    <Counter />
    <CountApp />
    <NameInput />
    <App /> 
  </StrictMode>,
)
