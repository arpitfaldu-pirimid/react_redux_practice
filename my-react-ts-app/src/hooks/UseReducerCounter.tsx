import { useReducer } from "react";

type Action = { type: "INC" } | { type: "DEC" };

function reducer(state: number, action: Action) {
  switch (action.type) {
    case "INC":
      return state + 1;
    case "DEC":
      return state - 1;
    default:
      return state;
  }
}

export default function UseReducerCounter() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <>
      <h2>useReducer</h2>
      <p>Count: {count}</p>
      <button onClick={() => dispatch({ type: "INC" })}>+</button>
      <button onClick={() => dispatch({ type: "DEC" })}>-</button>
    </>
  );
}
