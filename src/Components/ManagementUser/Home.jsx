import React, { useEffect, useState } from 'react'
 import { ToastContainer, toast } from 'react-toastify';
const Home = () => {
    const [user,setUser]=useState([])
    const [isLoading,setLoading]=useState(true)
    const [error,setError]=useState(null)

    const HandleOnClick=(()=>{
toast("Add Something in Cart")
    })

    useEffect(()=>{
        setTimeout(()=>{
            fetch("https://jsonplaceholder.typicode.com/users")

            .then((p)=>{
                if(!p.ok){
                    throw Error ('Data not Come from Api')
                }
                return p.json()
            })
            .then((data)=>{
                setUser(data)
                console.log(user)
                setError(false)
                setError(false)
            })
            .catch((error)=>{
                setError(error.message)
                setLoading(false)
            })
        },5000)
},[user])
  return (
    <div>
  {isLoading && <h4>Page is loading</h4>}
  {error && <h4>{error}</h4>}
{user.map((text,i)=>(<p key={i}>Name :{text.name}<br/>UserName: {text.username}<br/> Email:{text.email}</p>))}
 <button onClick={HandleOnClick}>Add </button>
 <ToastContainer />
    </div>
  )
}

export default Home