import { useRef } from "react";
import { useKey } from "./useKey";

export default function DisplayMovie({ resultFound, onSearch, searchVal }) {
  const inputEl = useRef(null);

  const focusInput = () => {
    if (document.activeElement === inputEl.current) return;
    else {
      inputEl.current.focus();
      onSearch("");
    }
  };

  useKey("Enter", focusInput);

  return (
    <div className="header">
      <h3>🥤USUSEPOPCORN</h3>
      <input
        type="text"
        placeholder="Search for a movie..."
        value={searchVal}
        onChange={(e) => onSearch(e.target.value)}
        ref={inputEl}
      />
      <h3>Total {resultFound} Results found</h3>
    </div>
  );
}
