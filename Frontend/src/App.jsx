import {useEffect,useContext ,useState } from 'react'
import Login from './components/Auth/Login.jsx'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard.jsx'
import AdminDashboard from './components/Dashboard/AdminDashboard.jsx'
import axios from 'axios'
import { AuthContext } from './context/AuthProvider.jsx'

function App() {
  const [userInfo, setUserInfo] = useContext(AuthContext)
  
  const [User, setUser] = useState(() => {
    if (userInfo) {
      const userData = userInfo
      return (userData.role)
    }
  })
  const [loggedInUser, setLoggedInUser] = useState(() => {
    if (userInfo) {
      const userData = userInfo
      return ( userData)
    }
  })
  useEffect(() => {
    setUser(userInfo ? userInfo.role : null)
    setLoggedInUser(userInfo ? userInfo : null)
  }, [userInfo])
  const handleLogin = async (email, password) => {
    const response=await axios.post('http://localhost:3200', { email, password })
    const userData=response.data
    setUser(userData.role)
    setLoggedInUser(userData)
    if(userData.role==='employee'){
    localStorage.setItem('loggedInUser', JSON.stringify({ role: userData.role, data: userData.data }))
    }
    else if(userData.role==='admin'){
      localStorage.setItem('loggedInUser', JSON.stringify({ role: userData.role, data: userData.data, employees: userData.employees }))
    }
    setUserInfo( JSON.parse(localStorage.getItem('loggedInUser')))
    
  }

  return (
    <>
      {!User ? <Login handleLogin={handleLogin} /> : ''}
      {User == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUser} /> : (User == 'admin' ? <AdminDashboard changeUser={setUser} data={loggedInUser}/> : '')}
    </>
  )
}

export default App