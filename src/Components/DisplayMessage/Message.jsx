import React from "react";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';;


const Message = () => {
  const HandleOnAddNewUser = () => {
    toast("Add New User");
  };
  return (
    <div>
      <h1>Todo App</h1>
      <button onClick={HandleOnAddNewUser}>Add New User</button>
      <ToastContainer />
    </div>
  );
};

export default Message;
