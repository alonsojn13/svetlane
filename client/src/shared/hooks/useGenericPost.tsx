import { useState } from "react";

const apiURL = import.meta.env.VITE_SERVER_API_URL;

function useGenericPost() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const addItem = async (url, payload) => {
    setLoading(true);
    setError(null);
    setData(null);

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(apiURL + "/api/v1" + url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.status == 204) {
        return true;
      } else if (!res.ok) {
        setError(result);
        throw result;
      }

      setData(result);
      return result;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, error, loading, addItem };
}

export default useGenericPost;
