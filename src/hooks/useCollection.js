import { useCallback, useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

/**
 * @param {string} endpoint - e.g. "/skills"
 * @param {object} options - { immediate: true }
 */
const useCollection = (endpoint, options = {}) => {
  const { immediate = true } = options;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosInstance.get(endpoint);
      setData(res.data?.data ?? res.data);
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    if (immediate) refetch();
  }, [immediate, refetch]);

  return { data, loading, error, refetch, setData };
};

export default useCollection;