import React, { useRef } from 'react'

function useRefFunction() {
  const userNameRef=useRef()
  const passwordRef=useRef()
  const HandleOnSubmit=(w)=>{
    w.preventDefault()
    console.log(userNameRef.current.value);
    console.log(passwordRef.current.value);
  }
  return (
    <div>

      <form onSubmit={HandleOnSubmit}>
          <label htmlFor="">Name</label>
          <input type="text " name="name" ref={userNameRef} />
          <label htmlFor="">Password</label>
          <input type="password" name="password" ref={passwordRef} />
          <button type="submit">Register</button>
        </form>
    </div>
  )
}

export default useRefFunction