import React, { useState } from "react";

const Form3 = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [number, setNumber] = useState("");

  const handleNameChange = (n) => {
    setName(n.target.value);
    console.log(n.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    console.log(e.target.value);
  };

  const handlePasswordChange = (p) => {
    setPassword(p.target.value);
    console.log(p.target.value);
  };

  const handleNumberChange = (n) => {
    setNumber(n.target.value);
    console.log(n.target.value);
  };

  const handleSubmit =(e)=> {
    e.preventDefault();

    let userInfo = {
      name: name,
      email: email,
      password: password,
      number: number
    };
    console.log(userInfo);
    setName('')
    setEmail('')
    setPassword('')
    setNumber('')

  };
  return (
    <div>
      <form  onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name"> Name: </label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={handleNameChange}
          />
        </div>
        <div>
          <label htmlFor="email"> Email: </label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={handleEmailChange}
          />
        </div>
        <div>
          <label htmlFor="password"> Password: </label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={handlePasswordChange}
          />
        </div>
        <div>
          <label htmlFor="number"> Mobile No: </label>
          <input
            type="number"
            id="number"
            name="number"
            value={number}
            onChange={handleNumberChange}
          />
        </div>
      <div>
        <button>Submit</button>
      </div>
      </form>
    </div>
  );
};

export default Form3;
