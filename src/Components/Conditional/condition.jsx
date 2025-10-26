import React, { Component } from 'react'
import Homepage from './Homepage'
import LogInPage from './LogInPage'

export default class Conditional extends Component { 
    constructor(props) {
        super(props)
        this.state = {
            isLoggedIn: false 
            
        }
    }

    render() {
        const { isLoggedIn } = this.state; 
        
        return (
            <div>
                {isLoggedIn ? <Homepage /> : <LogInPage />}
            </div>
        )
    }
}