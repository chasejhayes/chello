import { useEffect, useState } from "react"
import axios from "axios"
import type { Position, Board, User } from "./types"
import './styles.css'
import { Boards } from "./components/Boards"
import { UserInfo } from "./components/User"
import { AddBoardForm } from "./components/AddBoardForm"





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

        }
      } catch (error) {
        console.log(error)
      }
    }
    getUser()
  }, [])

  useEffect(() => {
    async function getBoards() {
      try {
        const res = await axios.get<Board[]>('/api/boards')
        if (res) {
          const boardData = res.data;
          setBoards(boardData)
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
        <UserInfo user={user} userRole={userRole} />
      </div>
      <div id="main_page">
        <div
          id="form">
          <AddBoardForm setBoards={setBoards} boards={boards} />
        </div>
        <Boards boards={boards} />
      </div>
    </div>
  )

}

export default App
