import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="App">
      <h1>{count}</h1>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        Increment
      </button>
      <button
        onClick={() => {
          setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : prevCount));
        }}
      >
        Decrement
      </button>
    </div>
  );
}
