import React, { useState } from 'react'
import User from './User'


const Users = () => {
    const [name,_setName]=useState(1234)
    const [age,_setAge]=useState(24)
  return (
    <div>


<User  name={name} age={age} />
  
    </div>
  )
}

export default Users