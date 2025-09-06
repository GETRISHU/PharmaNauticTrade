import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import AppContextProvider from './Context/AppContext.jsx'
import { GlobalProvider } from './Context/GlobalContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppContextProvider>
      <GlobalProvider>
        <App />
      </GlobalProvider>
    </AppContextProvider>
  </BrowserRouter>,
)