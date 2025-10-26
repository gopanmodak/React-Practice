import React, { Component } from 'react'

export default class Search extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
      handleChange:''
    }
  }
  handleOnChange=(number)=>{
    this.setState({handleChange:number.target.value})
  }

  render() {

    return (
      <div>
        <input type="text" onChange={this.handleOnChange} />
        <div>{this.state.handleChange}</div>
        
      </div>
    )
  }
}
