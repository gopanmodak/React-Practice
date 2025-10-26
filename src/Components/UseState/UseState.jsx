import React, { Component } from 'react'

export default class UseState extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
    count:0
    }
  }
  increase=()=>{
    this.setState({count:this.state.count+1})
  }
  decrease=()=>{
    this.setState({count:this.state.count-1})
  }
  render() {
    const {count }=this.state
    return (
      <div>
        <h1 > Count the Number </h1>
        <h1> count:{count}</h1>
        <button onClick={this.increase}>Increase</button>

        <button onClick={this.decrease} disabled={count===0}>Decrease</button>
      </div>
    )
  }
}
