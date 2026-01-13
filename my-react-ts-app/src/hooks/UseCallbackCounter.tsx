import { useState, useCallback } from "react";

export default function UseCallbackCounter() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  return (
    <>
      <h2>useCallback</h2>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </>
  );
}
