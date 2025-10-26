import React, { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [IsLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      fetch(url)
        .then((res) => {
            if(!res.ok){
                throw Error ("Data not come from API")
            }
          return res.json();
        })
        .then((file) => {
          setData(file);
          setIsLoading(false);
          setError(false);
        })
        .catch((error) => {
          setError(error.message);
          setIsLoading(false);
        });
    },3000);
  },[url]);
  return {data, IsLoading,error};
};

export default useFetch;
