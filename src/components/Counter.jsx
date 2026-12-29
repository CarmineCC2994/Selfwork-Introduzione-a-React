import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount((prev) => prev + 1);
  }

  function handleDecrement() {
    setCount((prev) => prev - 1);
  }

  return (
    <section className="state-box">
      <h2>Counter</h2>
      <p className="counter-value">{count}</p>
      <div className="counter-actions">
        <button type="button" onClick={handleDecrement} className="btn">
          -1
        </button>
        <button type="button" onClick={handleIncrement} className="btn btn-primary">
          +1
        </button>
      </div>
    </section>
  );
}