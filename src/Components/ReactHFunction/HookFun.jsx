import React, { useState } from 'react'

function HookFun() {
  
  const [count, setCount]=useState(0)
 const handleButton=()=>{
    setCount(count+1)
  }
  const handleButtonDecrease=()=>{
    setCount(count-1)
  }
  let reset=()=>{
    setCount(0)
  }
  return (
    <div>
      
     

    <h1>Counter using Hooks Function</h1>
    <h3>Count: {count}</h3>
    <button onClick={handleButton}>Increase</button>
    <button onClick={handleButtonDecrease} disabled={count===0}>Decrease</button>
     <button onClick={reset}>Reset</button>


    </div>
  )
}

export default HookFun