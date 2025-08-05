import React from 'react'
export default function LoginBtn(props) {
    const{onClick}=props;
  return (
    <div>
        <button className="custom-button" onClick={onClick} >Login</button>
    </div>
  )
}
