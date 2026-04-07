import React from "react";
import { useState } from 'react'

function Counter(){
    const [count, setCount] = useState(0);
    const inc = () => {
        setCount(count => count + 1);
    }
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={inc}>Increment</button>
        </div>
    );

}

export default Counter;