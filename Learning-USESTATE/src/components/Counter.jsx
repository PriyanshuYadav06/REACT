import React, { useState } from 'react'
import './Counter.css'
export default function Counter(props) {
    const{onClick,count}=props;
  return (
    <div className='container'>
       <p>You have clicked {count} times</p>
       <button onClick={onClick}>Click Me!</button>
      { props.children}
    </div>
  )
}
