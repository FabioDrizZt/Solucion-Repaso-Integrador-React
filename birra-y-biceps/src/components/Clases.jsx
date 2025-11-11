import { useEffect, useState } from 'react'
import Loading from './Loading.jsx'
import Error from './Error.jsx'
import { Link } from 'react-router-dom'

const URL = '/data/clases.json'

export default function Clases() {
  const [clases, setClases] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(URL)
      .then(response => response.json())
      .then(data => setClases(data))
      .catch(() => setError(true))
      .finally(() => setIsLoading(false))
  }, [])

  const categorias = ['Cardio', 'Fuerza', 'Flexibilidad', 'Combate'].sort()

  if (isLoading) return <Loading />
  if (error) return <Error />
  return (
    <article className="container">
      {categorias.map(cat => {
        const resultado = clases.filter(clase => clase.categoria === cat)
        if (resultado.length > 0) {
          return (
            <article key={cat} className="categoria">
              <h2>🏆 {cat}</h2>
              <div className="clases-grid" id={`grid-${cat}`}>
                {resultado.map(({ id, nombre, instructor, categoria, duracion, nivel, imagen, birra_incluida }) => (
                  <div className="card" key={id}>
                    <Link to={`/clase/${id}`}>
                      <div className="card-picture">
                        <img src={imagen} alt={nombre} title={nombre} />
                        <div className="card-badge">{categoria}</div>
                      </div>
                      <div className="card-content">
                        <h3 className="card-title">{nombre}</h3>
                        <p className="card-instructor">👨‍🏫 {instructor}</p>
                        <div className="card-info">
                          <span className="card-duration">⏱️ {duracion} min</span>
                          <span className="card-level">📊 {nivel}</span>
                        </div>
                        <div className="card-beer">
                          <p className="card-beer-title">🍺 Cerveza Incluida</p>
                          <p className="card-beer-name">{birra_incluida.nombre}</p>
                          <p className="card-beer-type">{birra_incluida.tipo}</p>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </article>
          )
        }
      })
      }
    </article>
  )
}


