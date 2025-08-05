import React from 'react'

export default function Card(props) {
    const{name,setName,title}=props;
  return (
    <div>
        <h2>Name state Variable ki value inside {title}: <span>{name}</span>
        </h2>
      <input type="text" onChange={(e)=>{setName(e.target.value)}} />
    </div>
  )
}
