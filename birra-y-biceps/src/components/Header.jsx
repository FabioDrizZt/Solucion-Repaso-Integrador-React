import { useAuth } from "../hook/useAuth";

export default function Header() {
  const { isLoggedIn, handleLogin, handleLogout, username, password, setUsername, setPassword } = useAuth()

  return (
    <header>
      <div className="brand-container">
        <h1 className="logo-title">🍺💪 BIRRA Y BÍCEPS</h1>
        <p className="slogan">Porque la vida es equilibrio.</p>
      </div>
      <div className="login-container">
        {!isLoggedIn ?
          <form id="loginForm" onSubmit={(e) => {
            console.log('submit')
            handleLogin(e)
          }}>
            <input
              type="text"
              value={username}
              id="username"
              placeholder="Usuario"
              onChange={e => setUsername(e.target.value)}
              required />
            <input
              type="password"
              id="password"
              placeholder="Contraseña"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn-quilmes">Ingresar</button>
          </form>
          :
          <div id="userInfo" >
            <span id="userNameDisplay"></span>
            <button onClick={handleLogout} id="logoutBtn" className="btn-quilmes-secondary">Cerrar sesión</button>
          </div>
        }
      </div>
    </header>
  )
}
