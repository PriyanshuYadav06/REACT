import React, { useState } from 'react'
import './Button.css'
export default function Button(props) {
    const[count,setCount]=useState(0);
    const{text,onClick}=props;
   function handleClick(){
    setCount((prev)=>{
        const newCount=prev+1;
        onClick(newCount);
        return newCount;
    });
  }
  return (
    <button className='customBtn' onClick={handleClick}>{text}</button>
  )
}
