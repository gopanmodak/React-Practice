import React, { useState } from "react";
import "./Form.css";
function Form() {
  let handleButtonClick = () => {
   
  };

  let handleNameChange = (p) => {
    setName(p.target.value);
   
  };
  let handleEmailChange = (p) => {
    setEmail(p.target.value);
   
  };
  let handlePasswordChange = (p) => {
    setPassword(p.target.value);
   
  };

  let handleOnSubmit = (y) => {
    y.preventDefault();
    
    let userInfo = {
      name: name,
      email: email,
      password: password,
    };

    console.log(userInfo);
  };

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="formContainer">
      <form className="form" action="" onSubmit={handleOnSubmit}>
        <h1>Registration Page</h1>
        <div>
          <label name="name">Name: </label>
          <input
            type="text"
            name="name"
            id="name"
            value={name}
            required
            onChange={handleNameChange}
          />
        </div>
        <div>
          <label name="email">Email: </label>
          <input
            type="email"
            name="email"
            id="email"
            value={email}
            required
            onChange={handleEmailChange}
          />
        </div>
        <div>
          <label name="password">Password: </label>
          <input
            type="password"
            name="password"
            id="password"
            value={password}
            required
            onChange={handlePasswordChange}
          />
        </div>
        <div>
          <button type="submit" className="format" onClick={handleButtonClick}>
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default Form;
