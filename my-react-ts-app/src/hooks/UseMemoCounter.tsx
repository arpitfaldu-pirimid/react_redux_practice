import { useState, useMemo } from "react";

export default function UseMemoCounter() {
  const [base, setBase] = useState(0);

  const computedValue = useMemo(() => {
    console.log("Expensive calculation");
    return base * 2;
  }, [base]);

  return (
    <>
      <h2>useMemo</h2>
      <p>Computed Value: {computedValue}</p>
      <button onClick={() => setBase(base + 1)}>Increment Base</button>
    </>
  );
}
