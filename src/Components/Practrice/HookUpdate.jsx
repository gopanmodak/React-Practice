import React, { useState } from "react";
import useFetch from "./useFetch";
 import { ToastContainer, toast } from 'react-toastify';

const HookUpdate = () => {
  const { data, IsLoading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);

  // Simple way to set users when data loads
  if (data && users.length === 0) {
    setUsers(data);
  }

  const HandleOnSearch = (r) => {
    setSearch(r.target.value);
    
  };

  // Simple delete function
  const handleDelete = (userId) => {
    const newUsers = users.filter(user => user.id !== userId);
    setUsers(newUsers);

    toast("Delete Successfully")
  };

  return (
    <div>
      <input
        type="search"
        name="search"
        value={search}
        onChange={HandleOnSearch}
        placeholder="Search users..."
      />
      {IsLoading && <h1>Page is Loading...</h1>}
      {error && <h1>{error}</h1>}
      
      {users
        .filter((user) => {
          return (
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase()) ||
            user.phone.toLowerCase().includes(search.toLowerCase()) ||
            user.username.toLowerCase().includes(search.toLowerCase()) ||
            user.website.toLowerCase().includes(search.toLowerCase())
          );
        })
        .map((user, i) => (
          <div key={user.id} style={{ 
            marginBottom: '15px', 
            padding: '10px', 
            border: '1px solid #ccc'
          }}>
            <p key={i}>
              <strong>ID : </strong>{user.id}<br/>
              <strong>Name : </strong>{user.name}<br/>
              <strong>Email : </strong>{user.email}<br/>
              <strong>Phone : </strong>{user.phone}<br/>
              <strong>UserName : </strong>{user.username}<br/>
              <strong>Website : </strong>{user.website}
            </p>
            <button 
              onClick={() => handleDelete(user.id)}
              style={{
                padding: '5px 10px',
                backgroundColor: 'red',
                color: 'white',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Delete
            </button>
          </div>
        ))}

        <ToastContainer />
    </div>
  );
};

export default HookUpdate;