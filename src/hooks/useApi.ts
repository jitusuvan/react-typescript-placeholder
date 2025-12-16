import { useMemo } from "react";
import axios from "axios";

import global from "../config/Global.json";
import { useAuth } from "../contexts/AuthContext";

const useApi = () => {
  const getAPI = (API_NAME: string) =>
    global.api.host + global.api[API_NAME as keyof typeof global.api];

  const getHost = () => global.api.host;

  const { authToken } = useAuth();
  const token = authToken?.access;

  // Memoize headers to prevent recreation on every render
  const headers = useMemo(() => {
    const headerObj: Record<string, string> = {};
    if (token) headerObj["Authorization"] = `Bearer ${token}`;
    return headerObj;
  }, [token]);

  // Create axios instance with default config
  const apiClient = useMemo(() => {
    return axios.create({
      baseURL: global.api.host,
      headers,
    });
  }, [headers]);

  return {
    getAPI,
    getHost,
    headers,
    apiClient,
    token,
  };
};

export default useApi;