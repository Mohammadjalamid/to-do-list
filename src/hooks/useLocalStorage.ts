import { useEffect, useState } from "react";

function useLocalStorage(key: string, initialValue: string) {
  const storedValue = localStorage.getItem(key);
  const [value, setValue] = useState(storedValue || initialValue);

  useEffect(() => {
    localStorage.setItem(key, value);
  }, [value]);

  return { value, setValue };
}

export default useLocalStorage;
