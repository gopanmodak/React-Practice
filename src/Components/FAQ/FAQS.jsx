import React, { useState } from 'react'

const FAQS = ({id,question,answer}) => {
const [toggle, setToggle]=useState(false)
  return (
   <div>
     <div>

      <h2>{question}</h2>
    </div>
    <p><button onClick={()=>{setToggle(!toggle)}}>{toggle?"-":"+"}</button></p>
     <div>

     {toggle && <p>{answer}</p>}
    </div>
   </div>
  )
}

export default FAQS