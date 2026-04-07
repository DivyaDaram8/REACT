import React, { useRef } from 'react'

function Focus() {
    const ref = useRef();
    const handleClick = () =>{
        ref.current.focus();
    }

  return (
    <div>
        <h1>Focus</h1>
        <input type="text" ref={ref} />
        <button onClick={handleClick}>Click to Focus</button>
    </div>
  )
}

export default Focus;
// If you give a reference to the button instead of the input field, the ref.current.focus() call will attempt to focus the button itself. This is valid because buttons are focusable elements in HTML. However, focusing a button is not a common use case since buttons are typically interacted with via clicks, not keyboard focus.
