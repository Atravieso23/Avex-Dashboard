import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import LoginPage from './components/LoginPage.jsx'
import './index.css'

function Root() {
  const [auth, setAuth] = useState(() => sessionStorage.getItem('avex_auth') === '1')

  const handleLogin = () => {
    sessionStorage.setItem('avex_auth', '1')
    setAuth(true)
  }

  return auth ? <App /> : <LoginPage onLogin={handleLogin} />
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)
