import { useEffect, useRef, useState } from 'react'
import './App.css'
function App() {
  const [count, setCount] = useState(0);
  const[flag,setFlag]=useState(false);
  let val=useRef(0);
  let btnref=useRef();
  useEffect(() => {
    console.log("I Will Run On Each Render!");
    console.log(val.current);
  })
  function changeColor(){
    btnref.current.style.backgroundColor="green";
  }
  return (
    <>
      <button
      onClick={()=>{setCount(count+1); val.current+=1}}
      ref={btnref} 
      >+</button>
      <br />
      <br />
      <div>
      {count}
      <p>value:{val.current}</p>
      </div>
      <br />
      <br />
      <button onClick={()=>{setCount(count-1); val.current-=1}} style={{backgroundColor:flag?"red":""}}>-</button>
      <br />
      <br />
      <button onClick={()=>{
        setFlag(!flag);
        changeColor();
      }}>Change color of 1St Button</button>
    </>
  )
}
export default App
