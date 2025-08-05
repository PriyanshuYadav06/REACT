import { useState } from 'react'
import './App.css'
import Counter from './components/Counter'

function App() {
  const[count,setCount]=useState(0);
  function clickHandeler(){
    setCount(count+1);
  }
  return (
    <div>
      <Counter onClick={clickHandeler} count={count}>
         <p>This is a Counter App</p>
         <span>Made With ❤️by Priyanshu Yadav</span>
      </Counter>
    </div>
  )
}

export default App
