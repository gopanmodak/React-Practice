import React from 'react'
import './Body.css'



const Body = (props) => {
    const {name, age}=props;
  return (
    <div>
     <div className='main'>
        <h1 className='subMain'>This is new Section </h1>
        <p className='para'>Name: {name}</p>
        <p className='para'>Age: {age}</p>
     </div>

     

    </div>
  )
}

export default Body