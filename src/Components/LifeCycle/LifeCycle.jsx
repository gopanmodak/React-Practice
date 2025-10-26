import React, { Component } from 'react'

export default class LifeCycle extends Component {
    constructor(props) {
      super(props)
    console.log('constructor')
      this.state = {
         count:0
      }
    }

    componentDidCatch(){
        console.log('componentDidCatch')
    }

    componentDidUpdate(){
        console.log('componentDidUpdate')
    }

    componentDidMount(){
        console.log('componentDidMount')
    }

    componentWillUnmount(){
        console.log('componentWillUnmount')
    }

    shouldComponentUpdate(){
        console.log('shouldComponentUpdate')
        return true
    }

    render() {
        console.log('render')
      const handleOnClick=(()=>{
          this.setState({count:this.state.count+1})
      })
    return (
      <div><p>Count : {this.state.count}</p>
      
      <button onClick={handleOnClick}>Click Me</button></div>
      
    )
  }
}
