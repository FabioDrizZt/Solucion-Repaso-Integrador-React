const categorias = ['Cardio', 'Fuerza', 'Flexibilidad', 'Combate'].sort()
const URL = './data/clases.json'
let clases
let armoHTML

const retornoCard = (clase) => {
  const { id, nombre, instructor, categoria, duracion, nivel, imagen, birra_incluida } = clase
  return `<div class="card">
              <a href="clase.html?id=${id}">
                <div class="card-picture">
                    <img src="${imagen}" alt="${nombre}" title="${nombre}">
                    <div class="card-badge">${categoria}</div>
                </div>
                <div class="card-content">
                    <h3 class="card-title">${nombre}</h3>
                    <p class="card-instructor">👨‍🏫 ${instructor}</p>
                    <div class="card-info">
                        <span class="card-duration">⏱️ ${duracion} min</span>
                        <span class="card-level">📊 ${nivel}</span>
                    </div>
                    <div class="card-beer">
                        <p class="card-beer-title">🍺 Cerveza Incluida</p>
                        <p class="card-beer-name">${birra_incluida.nombre}</p>
                        <p class="card-beer-type">${birra_incluida.tipo}</p>
                    </div>
                </div>
              </a>
            </div>`
}

const retornoError = () => {
  return `<div class="error">
                  <h1>⚠️ La función está demorada</h1>
                  <p>Estamos preparando las cervezas y ajustando las mancuernas 🍺🏋️</p>
                  <p>Intenta nuevamente en algunos instantes...</p>
              </div>`
}

const retornoCategoria = (cat) => {
  return `<article class="categoria">
              <h2>🏆 ${cat}</h2>
              <div class="clases-grid" id="grid-${cat}"></div>
          </article>`
}

const container = document.querySelector('.container')

const getClases = async (URL) => {
  armoHTML = ''
  try {
    const response = await fetch(URL)
    const data = await response.json()
    clases = await data

    if (clases.length > 0) {
      categorias.forEach(cat => {
        const resultado = clases.filter(clase => clase.categoria === cat)
        if (resultado.length > 0) {
          armoHTML += retornoCategoria(cat)
        }
      })
      
      container.innerHTML = armoHTML
      container.classList.remove('loading')
      
      // Ahora insertar las tarjetas en cada grid
      categorias.forEach(cat => {
        const resultado = clases.filter(clase => clase.categoria === cat)
        const grid = document.getElementById(`grid-${cat}`)
        if (grid && resultado.length > 0) {
          grid.innerHTML = resultado.map(clase => retornoCard(clase)).join('')
        }
      })
    }
  } catch (error) {
    armoHTML = retornoError()
    container.innerHTML = armoHTML
    container.classList.remove('loading')
  }
}

getClases(URL)

