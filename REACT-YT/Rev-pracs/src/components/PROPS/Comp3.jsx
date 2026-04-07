//Children prop example
import React from 'react'

function Comp3({children}) {
  return (
    <div>
        <button style = {{border: "2px solid black"}}>
            {children}
        </button>
    </div>
  )
}

export default Comp3;