import {useState} from "react";
import React from "react";
// This is a functional component that uses the useState hook to manage an array of items.

function ArraysEx(){
    const [items, setItems] = useState([]);
    const [input, setInput] = useState("");

    function handleAdd(){
        if(input.trim() !== ""){
            setItems([...items, input]); //Add current input to the items array
            setInput(""); // Clear the input field after adding the item
        }
    }
    function handleChange(e){
        setInput(e.target.value); // Update the input state with the new value
    }

    return (
        <>
            <input 
                value={input}
                // onChange = {(e) => setInput(e.target.value)}
                //OR
                onChange={handleChange}
                placeholder="Add item"
            />
            <button onClick={handleAdd}>
                Add Item
            </button>
            <ul>
                {items.map((item, index) => (
                  <li key={index}>{item}</li>
                 ))
                }
            </ul>
        </>
    )
}
export default ArraysEx;