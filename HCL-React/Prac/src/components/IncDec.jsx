import React, { useState } from 'react'

function IncDec() {
    const [count, setCount] = useState(0);
    const inc = () =>{
        setCount(prevCnt => prevCnt + 1);
    }
    const dec = () => {
        setCount(prevCnt => (prevCnt > 0 ) ? prevCnt - 1 : 0);
    }
  return (
    <>
        <h1>Count : {count}</h1>
        <button onClick={inc}>Increment</button>
        <button onClick={dec} disabled={count === 0}>Decrement</button>
    </>
  )
}

export default IncDec;