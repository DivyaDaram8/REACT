import React, { useRef } from 'react'

function Counter() {
    const count = useRef(0);
    const handleClick = () =>{
        count.current += 1;
        console.log(count.current);
    }
  return (
    <div>
        <h1>Count : {count.current}</h1>
        <button onClick={handleClick}>Increment</button>
    </div>
  )
}

export default Counter;

// useRef does not trigger a re-render when its value changes,
// so updating count.current will not cause the component to re-render.
// That's why the UI continues to show the initial value (Count: 0) even after clicking the button.
// This is actually a key feature of useRef — it's ideal for storing mutable values 
// that persist across renders without causing unnecessary re-renders.
// For displaying updated values on the UI, useState should be used instead.
