import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './feature/counter/CounterSlice'

function App() {
  const [amount,setAmount]=useState(0);
  const count=useSelector((state)=>state.counter.value);
  const dispatch=useDispatch();
  function handleIncrement(){
    dispatch(increment());
  }
  function handleDecrement(){
    dispatch(decrement());
  }
  function handleReset(){
    dispatch(reset());
  }
  function handleIncAmn(){
    dispatch(incrementByAmount(amount))

  }

  return (
      <div className='container'>
        <button onClick={handleIncrement}>+</button>
         <p>Count:  {count}</p>
        <button onClick={handleDecrement}>-</button>
        <br />
        <br />
        <button onClick={handleReset}>Reset</button>
        <br />
        <br />
        <input 
        type="number"
        value={amount}
        onChange={(e)=>{setAmount(e.target.value)}}
        />
        <br />
        <br />
        <button onClick={handleIncAmn}>Inc By Amount</button>
      </div>
  )
}

export default App
