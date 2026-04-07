import React from 'react'

function Styles() {
    const style = {
        color : "Red",
        fontFamily : "Roboto, sans-serif",
        fontSize : "50px",
    }
  return (
    <div>
        <h1 style= {{color: "Red", fontSize: "40px" }}> Inline styles </h1>
        <h1 style = {style}>Object styling</h1>
    </div>
  )
}

export default Styles;