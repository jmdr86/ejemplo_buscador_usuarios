import { useState } from 'react'
import Header from './Header'
import Resultados from './Resultados'
import config from './config/config'
import { mock1 } from './constants/users'
import './App.css'

function App() {
  const [busqueda, setBusqueda] = useState('')
  const [resultado, setResultado] = useState(null)

  const callServer = async (param) => {
    console.log("CLICK!")
    if (config.use_server) {
      try {
        let queryparams
        if (param === "all") {
          queryparams = "?limit=" + config.num_items
        } else {
          queryparams = "/search?q=" + busqueda
        }
        const response = await fetch(`${config.server_url}${queryparams}`)
        const data = await response.json()
        console.log(data)
        setResultado(data.users)
      } catch (error) {
        console.log(error)
      }
    } else {
      setResultado(mock1.users)
    }
  }

  return (
    <div id="main">
      <Header />

      <h2 id="buscador">Buscador de usuarios</h2>

      <input
        type="text"
        id="query"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Texto a buscar"
      />

      <button id="botonsearch" onClick={() => callServer()}>
        Buscar
      </button>

      <button id="botonall" onClick={() => callServer("all")}>
        Buscar Todos
      </button>

      {resultado && <Resultados resultado={resultado} />}
    </div>
  )
}

export default App