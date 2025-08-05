import React, { useState } from 'react'
import './App.css'
import LoginBtn from './components/LoginBtn'
import LogoutBtn from './components/LogoutBtn'
function App(){
  const[flag,setFlag]=useState(true);
  //Method 1
  // if(flag){
  //   return (
  //      <LogoutBtn  onClick={()=>setFlag(!flag)} />
  //   )
  // }else{
  //   return (
  //     <LoginBtn onClick={()=>setFlag(!flag)} />
  //   )
  // }

  //Method 2
  // return (
  //   <div>
  //     {flag ? <LogoutBtn onClick={()=>setFlag(!flag)} /> : <LoginBtn onClick={()=>setFlag(!flag)} />}
  //   </div>
  // )

  //Method 3
  return(
    <div>
    {flag && <LogoutBtn onClick={()=>setFlag(!flag)} />}
    {!flag && <LoginBtn onClick={()=>setFlag(!flag)} />}
  </div>
  )
}
export default App
