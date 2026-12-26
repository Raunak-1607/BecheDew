"use client";

import { useCallback, useEffect, useState } from "react";
import { apiRequest, getErrorMessage } from "@/lib/api";

type State<T> = {
  data: T | null;
  error: string | null;
  isLoading: boolean;
};

export function useApiData<T>(path: string) {
  const [state, setState] = useState<State<T>>({
    data: null,
    error: null,
    isLoading: true,
  });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;

    apiRequest<T>(path)
      .then((data) => {
        if (active) setState({ data, error: null, isLoading: false });
      })
      .catch((err) => {
        if (active) {
          setState({
            data: null,
            error: getErrorMessage(err),
            isLoading: false,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [path, version]);

  const reload = useCallback(() => {
    setState((prev) => ({ ...prev, error: null, isLoading: true }));
    setVersion((prev) => prev + 1);
  }, []);

  return { ...state, reload };
}
