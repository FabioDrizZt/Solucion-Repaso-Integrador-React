const URL_ADMINISTRADORES = './data/administradores.json'
const loginForm = document.getElementById('loginForm')
const userInfo = document.getElementById('userInfo')
const userNameDisplay = document.getElementById('userNameDisplay')
const logoutBtn = document.getElementById('logoutBtn')

// Mostrar el nombre de administrador almacenado al cargar la página
const currentAdmin = window.localStorage.getItem('administrador')
const currentRole = window.localStorage.getItem('rol')

if (currentAdmin) {
  mostrarAdmin(currentAdmin, currentRole)
} else {
  loginForm.style.display = 'flex'
}

// Función para validar el login
const validarAdmin = async (username, password) => {
  try {
    const response = await fetch(URL_ADMINISTRADORES)
    const datos = await response.json()
    return datos.admins.find(admin => admin.username === username && admin.password === password)
  } catch (error) {
    console.error('Error al cargar el archivo de administradores:', error)
    return null
  }
}

// Manejar el envío del formulario
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault()
  const username = document.getElementById('username').value
  const password = document.getElementById('password').value

  const adminValido = await validarAdmin(username, password)
  if (adminValido) {
    window.localStorage.setItem('administrador', adminValido.firstName + ' ' + adminValido.lastName)
    window.localStorage.setItem('rol', adminValido.rol)
    mostrarAdmin(adminValido.firstName + ' ' + adminValido.lastName, adminValido.rol)
  } else {
    window.alert('❌ Usuario o contraseña incorrectos')
  }
})

// Mostrar el nombre del administrador y el botón de cerrar sesión
function mostrarAdmin (nombre, rol) {
  loginForm.style.display = 'none'
  userInfo.style.display = 'flex'
  userNameDisplay.textContent = `Bienvenido, ${nombre} - ${rol}`
}

// Manejar el cierre de sesión
logoutBtn.addEventListener('click', () => {
  window.localStorage.removeItem('administrador')
  window.localStorage.removeItem('rol')
  userInfo.style.display = 'none'
  loginForm.style.display = 'flex'
})

