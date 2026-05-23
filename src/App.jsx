import { useState } from "react";
import "./App.css";

function App() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  const decrement = () => {
    setCount(prev => prev - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">

      <h1 className="title">
        Welcome to Counter App ✨
      </h1>

      <p className="author">— by Monisha 🤞</p>

      <div className="counter-box">

        <h2 className="count">
          {count}
        </h2>

        <div className="button-group">

          <button onClick={increment}>
            Increment +
          </button>

          <button onClick={decrement}>
            Decrement -
          </button>

          <button onClick={reset}>
            Reset
          </button>

        </div>
      </div>

    </div>
  );
}

export default App;