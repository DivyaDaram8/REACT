import React from 'react'

function P_InputComp({name, setName}) {
  return (
    <div>
        <input type="text" value={name} placeholder='Enter name' onChange={(e) => setName(e.target.value)} />
    </div>
  )
}

export default P_InputComp;