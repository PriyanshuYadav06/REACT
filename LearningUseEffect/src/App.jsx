import { useEffect, useState } from 'react'
import './App.css'
import LoggerComponent from './components/LoggerComponent'
import TimerComponent from './components/TimerComponent'
import MultiEffectComponent from './components/MultiEffectComponent'

function App() {
  // const[count,setCount]=useState(0);
  // const[total,setTotal]=useState(1);
  // First -> SideEffect Function
  //Second -> CleanUp Function
  //Third -> CommaSeparatedDepList

  // Variation-1 (Runs on Every Render)
  // useEffect(()=>{
  //   alert('I will Run Each Render');
  // })


  // Variation-2 (Runs on only First Render)
  // useEffect(()=>{
  //   alert('I will Run only First Render');
  // },[])


  //Varition-3 (Runs Every Time When Count Is Updated)
  // useEffect(()=>{
  //   alert('I Will Run Every Time When Count Is Updated');
  // },[count])


  // Varitaion-4 (Multiple Dependencies)
  // useEffect(()=>{
  //   alert('I Will Run Every Time When Count/Total Is Updated');
  // },[count,total])

  //variation-5 (underStand CleanUpFunction)
  // useEffect(() => {
  //   alert('Count Is Updated');
  //   return () => {
  //     alert('Count Is UnMounted From UI');
  //   }
  // }, [count])
  
  return (
    <>
       {/* <button onClick={()=>{setCount(count+1)}} style={{"cursor":"pointer"}}>UpdateCount</button>
       <br />
       Value of Count:{count}
       <br />
       <button onClick={()=>{setTotal(total+1)}} style={{"cursor":"pointer"}}>UpdateTotal</button>
       <br />
       Value of Total:{total} */}
       {/* <LoggerComponent /> */}
       {/* <TimerComponent /> */}
       {/* <MultiEffectComponent /> */}
    </>
  )
}

export default App
