import React from 'react'

function Todos(props) {
  return (
    <div>

<p> {props.todos.map((todo, index) =>(<p key={index}>{todo}</p>))}</p>

    </div>
  )
}

export default Todos