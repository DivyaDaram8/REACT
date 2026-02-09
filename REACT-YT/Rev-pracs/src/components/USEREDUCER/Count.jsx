import React, { useReducer, useState } from 'react'
import { initialState, countReducer } from './CountReducer'
function Count() {
    const [state, dispatch] = useReducer(countReducer, initialState);
    const [inputVal, setInputVal] = useState(0);

    const dispatchDecByVal = () =>{
        dispatch({type: 'decByVal', payload: +inputVal});
        setInputVal('');
    }
  return (
    <div>
        <h1>Count: {state.count} </h1>
        <h1>Message: {state.message} </h1>
        <h1>{state.isLoading ? "Loading..." : "Not Loading"}</h1>
        <button onClick={() => dispatch({type: 'increment'})}>Increment</button>
        <button onClick={() => dispatch({type: 'decrement'})}>Decrement</button>
        <button onClick={() => { dispatch({type: 'incByVal', payload: +inputVal}); setInputVal('')}}>Inc By Val</button>
        <button onClick={dispatchDecByVal}>Dec By Val</button>
        <input type='number' value={inputVal} placeholder='Enter a num' onChange={(e) => setInputVal(e.target.value)}/>
        <br />
        <hr />
        <br />
        <button onClick={() => dispatch({type: 'message', payload: "Hey There"})}>
            Click to see Message
        </button>
        <button onClick={() => dispatch({type: 'toggleLoading'})}>
            Toggle Loading
        </button>
    </div>
  )
}

export default Count