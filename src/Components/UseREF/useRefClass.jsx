import React, { Component, createRef } from "react";

export default class useRef extends Component {
  constructor(props) {
    super(props);
    this.userNameRef = createRef();
    this.passwordRef = createRef();
    this.state = {};
  }
  render() {
    const HandleOnSubmit = (event) => {
      event.preventDefault();
      console.log(this.userNameRef.current.value);
      console.log(this.passwordRef.current.value);
    };
    return (
      <div>
        
        <form onSubmit={HandleOnSubmit}>
          <label htmlFor="">Name</label>
          <input type="text " name="name" ref={this.userNameRef} />
          <label htmlFor="">Password</label>
          <input type="password" name="password" ref={this.passwordRef} />
          <button type="submit">Register</button>
        </form>
      </div>
    );
  }
}
