import { useEffect } from "react";

export function useKey(key, callback) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key.toLowerCase() === key.toLowerCase()) {
        callback(event);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [key, callback]);
}
