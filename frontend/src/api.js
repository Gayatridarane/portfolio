import { useEffect, useState } from "react";

export const API = import.meta.env.VITE_API_URL;

export function useList(path) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    fetch(`${API}/${path}/`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        setItems(data);
        setStatus(data.length ? "" : "Nothing added yet.");
      })
      .catch(() => setStatus("Could not load. Is the backend running?"));
  }, [path]);

  return [items, status];
}
