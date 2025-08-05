import React from 'react'
export default function LogoutBtn({onClick}) {
  return (
    <div>
        <button onClick={onClick} className="custom-button">Logout</button>
    </div>
  )
}