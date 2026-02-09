import React from "react";
import { useState } from "react";

function HooksExUseState(){
    const [inputValue, setInputValue] =useState('');
    
    function handleInputChange(e) {
        setInputValue(e.target.value); // Update the state with the new input value
    }

    const [count, setCount] = useState(0); // Initialize count state variable


// arrow function to increment count
    const incrementCount = () => { 
        setCount(count + 1); // Increment count by 1
    }



// function to decrement count
    function decrementCount() { 
        setCount(count - 1); // Decrement count by 1
    }

// function to reset count
    function resetCount() {
        setCount(0); // Reset count to 0
    }

    return (
        <>
           <div>
                <h1>Hooks Example</h1>
                <div>
                     <input value = {inputValue} onChange={handleInputChange} placeholder="Type something..." />
                     <p>{inputValue}</p>
                     <button onClick = {() => setInputValue('Default Text')}>Reset</button>
                </div>
                <hr />
                <h2>Count Example</h2>
                <div>
                    <button onClick={incrementCount}>Increment Count</button>
                    <button onClick={decrementCount}> Decrement Count</button>
                    <button onClick={resetCount}>Reset Count</button>
                    <p>Count: {count}</p>
                </div>
           </div>
        </>
    )
}
export default HooksExUseState;
// This is a functional component that uses the useState hook to manage state.