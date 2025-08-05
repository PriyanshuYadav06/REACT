 import { useState } from 'react'
import UserCard from './components/UserCard'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UserCard name='Priyanshu Yadav' style={{"border-radius":"10px"}} />
      <UserCard name='Priyanshu' style={{"border-radius":"10px"}}  />
      <UserCard name='PRIYANSHU YADAV' style={{"border-radius":"10px"}} />
    </>
  )
}

export default App
