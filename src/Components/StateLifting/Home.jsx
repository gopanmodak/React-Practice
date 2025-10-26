import React, { useState } from 'react'
import Todos from './Todos'
import NewTodo from './NewTodo'

function Home() {
  const [todos, setTodos] = useState(['todo1', 'todo2', 'todo3']) // Fixed: parentheses instead of brackets

  const handleOnTodo = (todo) => {
    setTodos([...todos, todo])
  }

  return (
    <div>
      <NewTodo onTodo={handleOnTodo}/>
      <Todos todos={todos}/>
    </div>
  )
}

export default Home