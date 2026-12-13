import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './header'


function App() {
  const [busqueda, setBusqueda] = useState('')

  return (
    <>
      <Header />

      <h2 id="buscador">Buscador de usuarios</h2>

      <div className="card">
        <input
          id="query"
          type="text"
          placeholder="Texto a buscar"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <button id="botonsearch">
          Buscar
        </button>
      </div>
    </>
  )
}

export default App