import { useEffect, useState } from "react"
import axios from "axios"

const User = ({user, userRole}) => {

  return (
    <div>
      <p>{user}</p>
      <p>{userRole}</p>
    </div>
  )

}

function App() {

  const [user, setUser] = useState('');
  const [userRole, setUserRole] = useState('')

  useEffect(() => {
    axios.get('/api/user').then(res => {
      const userData = res.data;
      setUser(`${userData.firstName} ${userData.lastName}`)
      setUserRole(`${userData.position}`)
      console.log(res.data)
    })
  })



  return (
    <div>
      <User user={user} userRole={userRole} />
    </div>
  )
  
}

export default App
