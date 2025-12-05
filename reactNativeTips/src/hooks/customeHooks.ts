import { useState } from "react";
import axios, { AxiosRequestConfig } from "axios";

export interface ApiRequest extends AxiosRequestConfig {
  url: string;
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  params?: Record<string, any>; // GET with params
  data?: any; // data: { productId: 10, qty: 2 }
}

export default function useApi<T = any>() {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);

  const request = async (config: ApiRequest): Promise<T | null> => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios<T>(config);
      return response.data;
    } catch (err) {
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { request, loading, error };
}


