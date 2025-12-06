import { useState, useEffect } from "react";

export default function useFetch(url){
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);

  useEffect(()=> {
    if(!url) return;

    const controller = new AbortController();
    const signal = controller.signal;

    setLoading(true);
    setError(null);

    fetch(url, { signal })
      .then(async (res) => {
        if(!res.ok){
          const text = await res.text();
          throw new Error(text || `${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then(json => {
        setData(json);
      })
      .catch(err => {
        if(err.name === "AbortError") return;
        setError(err);
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}