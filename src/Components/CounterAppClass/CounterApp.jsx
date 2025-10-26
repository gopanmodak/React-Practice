import React, { Component } from "react";
import "./Counter.css";

export default class CounterApp extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0
    };
  }

  increase =()=>{
    this.setState({count:this.state.count+1})
  }
  decrease =()=>{
this.setState({count:this.state.count-1})
  }
  reset =()=>{
    this.setState({count:0})
  }
  render() {
    return (
      <div className="class">
        <h1>Counter App</h1>
        <div className="classCount">
          <h2>Count:{this.state.count} </h2>
          <div className="classbutton">
            {" "}
            <button className="classed" onClick={this.increase}>+</button>
            <button className="classed" onClick={this.decrease}>-</button>
            <button className="classed" onClick={this.reset}>Reset</button>
          </div>
        </div>
      </div>
    );
  }
}
