import { useState } from "react";

import UseStateCounter from "./hooks/UseStateCounter";
import UseReducerCounter from "./hooks/UseReducerCounter";
import UseRefCounter from "./hooks/UseRefCounter";
import UseCallbackCounter from "./hooks/UseCallbackCounter";
import UseMemoCounter from "./hooks/UseMemoCounter";
import ReduxCounter from "./redux/ReduxCounter";

type View =
  | "useState"
  | "useReducer"
  | "useRef"
  | "useCallback"
  | "useMemo"
  | "redux";

export default function App() {
  const [view, setView] = useState<View>("useState");

  const renderView = () => {
    switch (view) {
      case "useState":
        return <UseStateCounter />;
      case "useReducer":
        return <UseReducerCounter />;
      case "useRef":
        return <UseRefCounter />;
      case "useCallback":
        return <UseCallbackCounter />;
      case "useMemo":
        return <UseMemoCounter />;
      case "redux":
        return <ReduxCounter />;
      default:
        return null;
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Hooks & Redux Demo</h1>

      {(
        ["useState", "useReducer", "useRef", "useCallback", "useMemo", "redux"] as View[]
      ).map(v => (
        <button
          key={v}
          onClick={() => setView(v)}
          style={{ marginRight: 10, fontWeight: view === v ? "bold" : "normal" }}
        >
          {v}
        </button>
      ))}

      <hr />
      {renderView()}
    </div>
  );
}
