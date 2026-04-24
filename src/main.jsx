import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './authContext.jsx'
import ProjectRoutes from './Routes.jsx';
import { BrowserRouter as Router } from 'react-router-dom'
import { ThemeProvider } from '@primer/react'  // ← add this

ReactDOM.createRoot(document.getElementById('root')).render(
  <ThemeProvider>          {/* ← wrap here */}
    <AuthProvider>
      <Router>
        <ProjectRoutes />
      </Router>
    </AuthProvider>
  </ThemeProvider>
);