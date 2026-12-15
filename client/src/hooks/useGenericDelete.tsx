import React, { useEffect, useState } from "react";

import { API_URL } from "@/config.js";

function useGenericDelete() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const deleteItem = async (url) => {
    setLoading(true);
    setError(null);

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(API_URL + "/api/v1" + url, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const text = await response.text();
      const result = text ? JSON.parse(text) : null;

      if (!response.ok) {
        throw result || {
          message: "Request failed",
          status: response.status,
        };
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

  return { data, error, loading, deleteItem };
}

export default useGenericDelete;
