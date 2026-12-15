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

const Boards = ({boards}: {boards: Board[]}) => {

  return (
      <div id="board_display">
        <ul id="board_cards">
          {boards.map((boards) =>
          <li id="board_item" key={boards.id}>
            <p className="title">{boards.name}</p>
            <p>Created by:{boards.creator}</p>
            <p>Due:{boards.dueDate}</p>
            <p>{boards.urgent}</p>
            <ul>{boards.tasks.map(task => <li>{task}</li> )}</ul>
            </li>)}
        </ul>
      </div>

  )
}


    // name: string;
    // creator: string;
    // dueDate: string;
    // urgent: boolean;
    // tasks: string[];


function App() {

  

  const [user, setUser] = useState('');
  const [userRole, setUserRole] = useState<Position | null>(null)
  // const [boards, setBoards] = useState<Board[]>([{
  //   name: "c", creator: "c", dueDate:"10/02/1992", urgent: true, tasks: ["a", "b"], id: "234324"
  // }])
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
          console.log(res.data)

          setBoards(boardData)
        }
      } catch (error) {
        console.log(error)
        
      }
    }
    getBoards()
  }, [])

   console.log(boards)


  return (
    <div id="container"> 
      <div id="profile_view">
         <User user={user} userRole={userRole} />
      </div>
      <div id="main_page">
        <div 
        id="form">Form goes here
        </div>
        <Boards boards={boards}/>
      </div>
    </div>
  )

}

export default App
