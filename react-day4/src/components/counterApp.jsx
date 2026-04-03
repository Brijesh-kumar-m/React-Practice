import { useState } from "react";

function CountApp() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement(){
    setCount(count - 1);
  }

  function reset(){
    setCount(0);
  }
  return(
    <div>
      <h2>Count: {count}</h2>
      <button style={{ margin: "5px" }} onClick={increment}>Increment</button>
      <button style={{ margin: "5px" }} onClick={decrement}>Decrement</button>
      <button style={{ margin: "5px" }} onClick={reset}>Reset</button>
    </div>
  )
}

export default CountApp;