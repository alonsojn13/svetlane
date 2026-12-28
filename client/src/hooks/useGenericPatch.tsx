import React, { useEffect, useState } from "react";

import { API_URL } from "@/config.js";

function useGenericPatch() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(
    false);

  const patchItem = async (url, payload) => {
    setLoading(true);
    setError(null);

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(API_URL + "/api/v1" + url, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const text = await response.text();
      const result = text ? JSON.parse(text) : null;

      if (!response.ok) {
        throw (
          result || {
            message: "Request failed",
            status: response.status,
          }
        );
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

  return { data, error, loading, patchItem };
}

export default useGenericPatch;
