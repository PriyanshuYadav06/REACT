import React from 'react'
import priyanshuimg from '../assets/priyanshu.jpg'
import './UserCard.css'
export default function UserCard(props) {
    const {name,style}=props;
  return (
    <div>
            <div className='user-container' style={style}>
            <h1 id='name '>{name}</h1>
            <img id='user-img' src={priyanshuimg} alt="Priyanshu" />
            <p>Description of:{name}</p> 
        </div>
    </div>
  )
}
