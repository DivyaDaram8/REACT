import React, { useState } from 'react';
// import "../styles/style1.css";

function Counter() {
    const [count,setCount] = useState(0);
    const handleIncrement = () =>{
        setCount(count + 1);
    }
    const handleDecrement = () => {
        setCount(count - 1);
    };
  return (
    <div>
        <div className='container'>
            <h1 className='number'>{count}</h1>
        </div>
        <div className='btns-container'>
            <button onClick = {handleIncrement} className='increment'>+</button>
            <button onClick = {handleDecrement} className='increment'>-</button>
        </div>
    </div>
  )
}

export default Counter