import React, { useState } from "react";

const Form4 = () => {
   const [user,setUser]=useState({name:'',email:'',password:''})
const{name,email,password}=user


const handleChange=(e)=>{
    setUser({...user,[e.target.name]:e.target.value})
}


const handleSubmit=(e)=>{
    e.preventDefault()
    console.log(user)

}
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
    <h1>Registration Page</h1>
    <div>
        <label htmlFor="name">Name:  </label>
        <input type="text" name="name" value={name} onChange={handleChange} />
    </div>
    <div>
        <label htmlFor="email">Email: </label>
        <input type="email" name="email" value={email} onChange={handleChange} />
    </div>
    <div>
        <label htmlFor="password">Password: </label>
        <input type="password" name="password"  value={password} onChange={handleChange}/>
    </div>
<div>
    <button>Submit</button>
</div>
      </form>
    </div>
  );
};

export default Form4;
