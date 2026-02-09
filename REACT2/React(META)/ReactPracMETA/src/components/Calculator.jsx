import React from "react";
import {useState} from "react";
import '../App.css';

function Calculator(){
    const [inputValue, setInputValue] = useState('');
    const [sum, setSum] = useState(0); // Initialize sum state to 0
    function handleChange(e){
        setInputValue(e.target.value); // Update the state with the new input value
    }
    function handleSum(){
        setSum(sum + parseInt(inputValue || 0)); // Add the input value to the sum
        setInputValue('');
    }
    function handleSub(){
        setSum(sum - parseInt(inputValue || 0)); // Subtract the input value from the sum
        setInputValue('');
    }
    function handleMult(){
        setSum(sum * parseInt(inputValue || 1)); // Subtract the input value from the sum
        setInputValue('');
    }
    function handleDiv(){
        const divisor = parseInt(inputValue);
        if(divisor !== 0){
            setSum(sum / divisor); // Subtract the input value from the sum
        }else{
            alert("Cannot divide by zero!"); // Handle division by zero
        }
        setInputValue('');
    }
    function handleInputChange(){
        setInputValue('');
    }
    function handleResultChange(){
        setSum(0); // Subtract the input value from the sum
    }

    return(
        <div>
            <h1>Simplest Working Calculator</h1>
            <h2>Current Sum: {sum}</h2>
            < input onChange ={handleChange} 
            value={inputValue}
            placeholder="Type a Number"  />
            <button onClick={handleSum}>Add</button>
            <button onClick={handleSub}>Subtract</button>
            <button onClick={handleMult}>Multiply</button>
            <button onClick={handleDiv}>Divide</button>
            <button onClick={handleInputChange}>Reset Input</button>
            <button onClick={handleResultChange}>Reset Result</button>
        </div>
    )
}
export default Calculator;