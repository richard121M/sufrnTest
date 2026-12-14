import React from 'react'
import ReactDOM from 'react-dom/client'
import Home from './pages/home'
import MyGlobalStyles from './styles/globalStyles'


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MyGlobalStyles></MyGlobalStyles>

    <Home/>
  </React.StrictMode>,
)
