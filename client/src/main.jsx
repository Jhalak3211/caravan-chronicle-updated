// client/src/main.jsx (UPDATED FOR AUTH CONTEXT)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// Import the AuthProvider (assuming you created it at src/context/AuthContext.jsx)
import { AuthProvider } from './context/AuthContext.jsx' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* WRAP THE APP WITH THE AUTH PROVIDER */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)

