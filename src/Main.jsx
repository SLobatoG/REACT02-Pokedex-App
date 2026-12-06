// src/Main.jsx → Punto de entrada de la aplicación React
// Aquí se monta la app en el DOM (index.html → #root)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Estilos globales de la aplicación (Sass)
import "../sass/app.scss";
// Componente raíz de la app
import App from './App.jsx'

// Creación del root de React
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>, // StrictMode ayuda a detectar errores potenciales en desarrollo
)
