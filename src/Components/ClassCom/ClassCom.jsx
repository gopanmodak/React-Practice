import React, { useState } from 'react'

const ClassCom = () => {
     const [methodeHandle, setmethodeHandle]=useState('')

    const handleOnChange=(l)=>{
  setmethodeHandle(l.target.value)
    }
  return (
    
    <div>

        <h1>This is Function </h1>
        <input type="text" placeholder='Enter your Name' onChange={handleOnChange} />
        <p>{methodeHandle}</p>

    </div>
  )
}

export default ClassCom