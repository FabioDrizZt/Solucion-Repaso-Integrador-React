const URL = './data/clases.json'
const claseDetailsContainer = document.querySelector('.clase-details')

// Obtener el ID de la URL
const params = new URLSearchParams(window.location.search)
const claseId = parseInt(params.get('id'))

const getClaseDetails = async () => {
  try {
    const response = await fetch(URL)
    const data = await response.json()
    const clase = data.find(item => item.id === claseId)

    if (clase) {
      claseDetailsContainer.innerHTML = `
        <div class="clase-header">
          <h2>${clase.nombre}</h2>
          <p class="instructor">👨‍🏫 Instructor: ${clase.instructor}</p>
        </div>
        
        <div class="clase-body">
          <div>
            <img src="${clase.imagen}" alt="${clase.nombre}" class="clase-image" />
            
            <div class="clase-meta">
              <div class="meta-item">
                <strong>⏱️ Duración</strong>
                <span>${clase.duracion} min</span>
              </div>
              <div class="meta-item">
                <strong>📊 Nivel</strong>
                <span>${clase.nivel}</span>
              </div>
              <div class="meta-item">
                <strong>🔥 Calorías</strong>
                <span>${clase.calorias_quemadas}</span>
              </div>
            </div>

            <div class="beer-section">
              <h3>🍺 CERVEZA INCLUIDA</h3>
              <div class="beer-details">
                <div class="beer-detail-item">
                  <strong>Nombre:</strong>
                  <span>${clase.birra_incluida.nombre}</span>
                </div>
                <div class="beer-detail-item">
                  <strong>Tipo:</strong>
                  <span>${clase.birra_incluida.tipo}</span>
                </div>
                <div class="beer-detail-item">
                  <strong>Graduación:</strong>
                  <span>${clase.birra_incluida.graduacion}</span>
                </div>
                <div class="beer-detail-item">
                  <strong>Origen:</strong>
                  <span>${clase.birra_incluida.origen}</span>
                </div>
              </div>
              <div class="beer-description">
                ${clase.birra_incluida.descripcion}
              </div>
            </div>
          </div>
          
          <div class="clase-info">
            <h3>📝 Descripción</h3>
            <p>${clase.resumen}</p>
            
            <h3>📅 Horarios Disponibles</h3>
            <ul class="horarios-list">
              ${clase.horarios.map(horario => `<li>${horario}</li>`).join('')}
            </ul>
            
            <h3>🎒 Equipamiento Necesario</h3>
            <ul class="equipamiento-list">
              ${clase.equipamiento.map(item => `<li>${item}</li>`).join('')}
            </ul>
            
            <h3>💪 Beneficios</h3>
            <ul class="beneficios-list">
              ${clase.beneficios.map(beneficio => `<li>${beneficio}</li>`).join('')}
            </ul>
          </div>

        </div>
      `
    } else {
      claseDetailsContainer.innerHTML = '<p class="error">❌ Clase no encontrada. ¿Se fue a tomar una birra? 🍺</p>'
    }
  } catch (error) {
    claseDetailsContainer.innerHTML = '<p class="error">❌ Error al cargar los detalles de la clase. Intenta nuevamente.</p>'
  }
}

getClaseDetails()

