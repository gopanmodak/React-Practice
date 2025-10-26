import React from 'react'
import useFetch from './ueFetch'

const CustomHook = () => {

    const {data,isLoading,error}=useFetch("https://jsonplaceholder.typicode.com/photo")
  return (
    <div>
          {isLoading && <h3>Page is Loading...</h3>}
          {error && <h3>{error}</h3>}
        {data.map((photo,index)=>(<p key={index}>{photo.title}<br/> {photo.url}</p>))}
    </div>
  )
}

export default CustomHook