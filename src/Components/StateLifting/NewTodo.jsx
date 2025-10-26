import React, { useState } from "react";
import { VscArrowSmallRight } from "react-icons/vsc";
;

function NewTodo(props) {

    const [todo,setTodo]=useState('')
  const handleChange = (e) => {
    setTodo(e.target.value)
  };

  const handleSubmit = (e) => {
    props.onTodo(todo)
     setTodo('')
    e.preventDefault();
  };
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="addTask">Add todo: </label>
          <input type="text" name="addTask"  id="addTask" value={todo} onChange={handleChange} />
          <button> <VscArrowSmallRight />

</button>
        </div>
      </form>
    </div>
  );
}

export default NewTodo;
