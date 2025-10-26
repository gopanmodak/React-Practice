import React, { useState } from 'react'

const UseEffectExample = () => {
  const [count,setCount]=useState(0)

  const handleOnClick=()=>{
setCount(count+1)
console.log(count+1)
} 
 return (
    <div><h1>Count:{count}</h1>
    <button onClick={handleOnClick}> Increase</button>
    </div>
  )
}

export default UseEffectExample