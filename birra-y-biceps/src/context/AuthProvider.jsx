import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export default function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [users, setUsers] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState({})

  useEffect(() => {
    fetch('/data/administradores.json')
      .then(response => response.json())
      .then(data => setUsers(data.admins))
  }, [])

  const handleLogin = (e) => {
    // TODO: Implement login logic
    e.preventDefault();
    const foundUser = users.find(u => u.username === username && u.password === password);
    if (foundUser) {
      setUser(foundUser)
    } else {
      alert('Credenciales inválidas');
      return;
    }
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    // TODO: Implement logout logic
    setUser({})
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{
      isLoggedIn,
      user,
      handleLogin,
      handleLogout,
      username,
      password,
      setUsername,
      setPassword,
    }}>
      {children}
    </AuthContext.Provider>
  )
}


