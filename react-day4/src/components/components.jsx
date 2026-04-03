import { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ margin: "20px" }}>
      <h1>Count: {count}</h1>
      <button style={{ margin: "5px" }} onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button style={{ margin: "5px" }} onClick={() => setCount(count - 1)}>
        Decrement
      </button>
      <button style={{ margin: "5px" }} onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}
export default Counter;