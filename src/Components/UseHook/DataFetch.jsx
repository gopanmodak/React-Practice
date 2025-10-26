import React, { useEffect, useState } from 'react'

const DataFetch = () => {
  const [comment, setComment]=useState([])
  const [isLoading,setLoading]=useState(true)
  const [error,setError]=useState(false)

  useEffect(()=>{
   setTimeout(()=>{
     fetch('https://jsonplaceholder.typicode.com/comment')
    .then((res)=>{
      if(!res.ok){
        throw Error('Could not fetch the data for that resource')
      }
      return res.json()
    })
    .then((D)=>{
      setComment(D)
      setLoading(false)
      setError(false)
      console.log(comment)
    }).catch((err)=>{
      setError(err.message)
      setLoading(false)
    })
   },3000)
  },[comment])
  return (
    <div>
      {isLoading && <h3>Page is Loading...</h3>}
      {error && <h3>{error}</h3>}
    {comment.map((todo, index)=>(<p key={index}>Name: {todo.name} <br/>Email:{todo.email}<br/>Body: {todo.body}</p>))}
    
    </div>
  )
}

export default DataFetch