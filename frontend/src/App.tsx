import { useEffect, useState } from "react"
import axios from "axios"
import type { UserProps, Position } from "./types"

interface User {
  firstName: string;
  lastName: string,
  position: Position | null
}



const User = ({ user, userRole }: UserProps) => {

  return (
    <div>
      <p>{user}</p>
      <p>{userRole}</p>
    </div>
  )

}

function App() {

  

  const [user, setUser] = useState('');
  const [userRole, setUserRole] = useState<Position | null>(null)


  useEffect(() => {
    async function getUser() {
      try {
        const res = await axios.get<User>('/api/user')
        if (res) {
          const userData = res.data;
          setUser(`${userData.firstName} ${userData.lastName}`)
          setUserRole(userData.position)
          console.log(res.data)

        }
      } catch (error) {
        console.log(error)
      }
    }
    getUser()
  }, [])



  return (
    <div>
      <User user={user} userRole={userRole} />
    </div>
  )

}

export default App
