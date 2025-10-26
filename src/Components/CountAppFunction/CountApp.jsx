import React, { useState } from 'react'

const CountApp = () => {
    
    const [count, setCount]=useState(0);
   const increase=()=>{
        setCount(count+1)
    }
   const decrease=()=>{
    setCount(count-1)
}
const reset=()=>{
    setCount(0)
}
return (
    
    <div className='class'>
      <h1>Counter App</h1>
      <div className='mainDiv'>
        <h2>Count:{count}</h2>
        <button onClick={increase}>+</button>
        <button onClick={decrease}>-</button>
        <button onClick={reset}>reset</button>
      </div>


        </div>
    
  )
}

export default CountApp