import React, { useState } from 'react'
import './Counter.css'

function Counter() {
  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  return (
    <div className="counter-box">
      <h2 className="counter-heading">Counter</h2>

      <p className="counter-number">{count}</p>

      <div className="counter-controls">
        <button
          className="counter-btn-primary"
          onClick={increment}
        >
          Increase
        </button>

        <button
          className="counter-btn-secondary"
          onClick={decrement}
        >
          Decrease
        </button>
      </div>
    </div>
  )
}

export default Counter

