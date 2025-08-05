import React from 'react'
import './App.css'

function App() {
  function HandelClick() {
    alert('Button Clicked')
  }
  function HandelOver(e) {
    console.log('Mouse Over')
    e.target.style.color = "red"
  }
  function HandleOut(e) {
    console.log("Mouse Out");
    e.target.style.color = "black";
  }
  function HandelChange(e) {
    console.log(e.target.value)
  }
  function HandelSubmit(e) {
    e.preventDefault();
    alert('Form Submitted');
    console.log('Form Submitted');
  }

  return (
    <> 
        <h1 onMouseOver={HandelOver}  onMouseOut={HandleOut}>React App</h1>
        <button onClick={HandelClick}>Click Me!</button>
       <form action="" onSubmit={HandelSubmit}>
          <input type="text" onChange={HandelChange} />
          <input type="submit" value="Submit" />
       </form>
    </>
  )
}

export default App
