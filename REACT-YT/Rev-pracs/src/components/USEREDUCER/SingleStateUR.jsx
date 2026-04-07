import React, { useReducer } from 'react';

// 1️⃣ Initial state (just a number)
const initialState = 0;

// 2️⃣ Reducer function handling actions
const reducer = (state, action) => {
  switch (action.type) {
    case 'increment':
      return state + 1;
    case 'decrement':
      return state - 1;
    case 'reset':
      return initialState;
    default:
      throw new Error('Unknown action');
  }
};

function SingleStateUR() {
  // 3️⃣ state = current count, dispatch = function to update state
  const [state, dispatch] = useReducer(reducer, initialState);
  // reducer returns the new state based on the action dispatched
  return (
    <div>
      <h1>Count: {state}</h1>
      {/* 4️⃣ Dispatching actions */}
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}

export default SingleStateUR;
