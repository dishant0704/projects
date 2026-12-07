import React from 'react'

const CountBtn = ({ count, setCount }) => {
  return (
    <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is&nbsp;<b>{count}</b>
        </button>
  )
}

export default CountBtn
