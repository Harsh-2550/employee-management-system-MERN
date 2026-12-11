import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthContext from './context/AuthContext.jsx'
import ThemeContext from './context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <AuthContext>
        <ThemeContext>
          <App />
        </ThemeContext>
      </AuthContext>
    </BrowserRouter>
)
