import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      fetch(url)
        .then((res) => {
          if (!res.ok) {
            throw  Error(" Data not found");
          }
          return res.json();
        })
        .then((p) => {
          setData(p);
          setError(false);
          setLoading(false);
        })
        .catch((error) => {
          setError(error.message);
          setLoading(false);
        });
    }, 3000);

    
  }, [url]);

  return { data, isLoading, error };
};

export default useFetch;
