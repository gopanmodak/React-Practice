import React from 'react'
import PropTypes from 'prop-types'
function User(props) {
  return (
    <div>

        {props.name}    <br/>
        {props.age}
    </div>
  )
}
User.propTypes={
    name:PropTypes.string,
    age:PropTypes.number
}
User.defaultProps={
    name:'default name',
    age:0
}
export default User