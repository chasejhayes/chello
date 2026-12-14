import { useEffect, useState } from "react"
import axios from "axios"
import type { UserProps, Position, Board } from "./types"
import './styles.css'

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
  const [boards, setBoards] = useState<Board[]>([])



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

  useEffect(() => {
    async function getBoards(){
      try {
        const res = await axios.get<Board[]>('/api/boards')
        if(res){
          const boardData = res.data;
             console.log('got boards')
          console.log(boardData)
          setBoards(boardData)
          console.log(boards)
        }
      } catch (error) {
        console.log(error)
        
      }
    }
    getBoards()
  }, [])



  return (
    <div id="container"> 
      <div id="profile_view">
         <User user={user} userRole={userRole} />
      </div>
      <div id="board_view">
        <div id="form">Form goes here</div>
        <div id="boards">
          <ul>
            {boards.map(board => {
              <li key={board.id}>{board.name}</li>
            })}
          </ul>
        </div>
      </div>
    </div>
  )

}

export default App
