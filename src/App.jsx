import { useState } from 'react'
import './App.css'
import Header from './Header'
import Resultados from './Resultados'
import { mock1 } from './constants/users'

function App() {
  const [busqueda, setBusqueda] = useState('')
  const [resultado, setResultado] = useState(mock1.users)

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

      <Resultados resultado={resultado} />
    </>
  )
}

export default App