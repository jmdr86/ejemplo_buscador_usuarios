import { useState } from 'react'
import Header from './Header'
import Resultados from './Resultados'
import config from './config/config'
import { mock1 } from './constants/users'
import './App.css'

function App() {
  const [busqueda, setBusqueda] = useState('')
  const [resultado, setResultado] = useState(null)

  const callServer = async () => {
    console.log("CLICK!")
    if (config.use_server) {
      const response = await fetch(config.server_url)
      const data = await response.json()
      console.log(data)
      setResultado(data.users)
    } else {
      setResultado(mock1.users)
    }
  }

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

        <button id="botonall" onClick={() => callServer()}>
          Ver Todos
        </button>
      </div>

      {resultado && <Resultados resultado={resultado} />}
    </>
  )
}

export default App