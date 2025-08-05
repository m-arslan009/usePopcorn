import { useState, useEffect } from "react";

export function useLocalStorage(Key, initialValue) {
  const [List, setList] = useState(() => {
    const result = localStorage.getItem(Key);
    return result ? JSON.parse(result) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(Key, JSON.stringify(List));
  }, [List, Key]);

  return [List, setList];
}
