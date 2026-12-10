import { useEffect } from "react"
import axios from "axios"



function App() {

  useEffect(() => {
    axios.get('/api/ping').then(res => {
      console.log(res.data)
    })
  })



  return (
    <div>test</div>
  )
  
}

export default App
