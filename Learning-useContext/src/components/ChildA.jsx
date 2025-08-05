import React, { useContext } from 'react'
import { UserContext, ThemeContext } from "../App";
import ChildB from './ChildB'
export default function ChildA() {
  const {user,setUser}=useContext(UserContext);
  // setUser({name:"Lisa Yadav"})
  console.log(user)
  return (
    <div>
       <ChildB />
    </div>
  )
}
