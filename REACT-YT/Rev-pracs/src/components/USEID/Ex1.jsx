import React, { useId } from 'react'

function Ex1() {
    const id = useId();
  return (
    <div>
        <label htmlFor={id}>Email: </label>
        <input type="email" placeholder='Enter email' id={id}/>
        
    </div>
  )
}

export default Ex1