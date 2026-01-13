import { useRef, useState } from "react";

export default function UseRefCounter() {
  const countRef = useRef(0);
  const [, forceRender] = useState(0);

  return (
    <>
      <h2>useRef</h2>
      <p>Count: {countRef.current}</p>
      <button
        onClick={() => {
          countRef.current++;
          forceRender(v => v + 1);
        }}
      >
        +
      </button>
      <button
        onClick={() => {
          countRef.current--;
          forceRender(v => v + 1);
        }}
      >
        -
      </button>
    </>
  );
}
