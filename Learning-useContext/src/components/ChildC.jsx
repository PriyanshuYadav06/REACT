import React, { useContext } from 'react'
import { UserContext, ThemeContext } from "../App";
export default function ChildC() {
  const user=useContext(UserContext)
  const {theme,setTheme }= useContext(ThemeContext);
  function handleClick() {
    setTheme(theme === "light" ? "dark" : "light");
  }
  return (
    <div>
        <button onClick={handleClick}>Change-Theme</button>   
    </div>
  )
}
