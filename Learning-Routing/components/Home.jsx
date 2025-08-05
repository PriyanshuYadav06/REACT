import React from 'react'
import { useNavigate } from 'react-router'

export default function Home() {
  const navigate=useNavigate();
  function handelClick(){
    navigate('/about')
  }
  return (
    <div>
      <h1>HOME</h1>
      <button onClick={handelClick}>Move To About Page</button>
    </div>
  )
}
