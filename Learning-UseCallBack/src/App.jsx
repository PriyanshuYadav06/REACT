import { useCallback, useState } from 'react'
import './App.css'
import ChildComponent from './component/ChildComponent'
function App() {
  const [count, setCount] = useState(0)
  const handleClick=useCallback(()=>{
      setCount(count+1)
  },[])
  return (
    <>
      <div>{count}</div>
      <br />
      <br />
      <button onClick={handleClick}>+</button>
      <br /> <br />
      <div>
          <ChildComponent btnName="Click Me2!" handleClick={handleClick} />
      </div>
    </>
  )
}
export default App
