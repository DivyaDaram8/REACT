import React from 'react'


function Styles2() {
    const [isActive, setIsActive] = React.useState(false);
  return (
    <div>
        <h1>Applying Inline Styles Dynamically</h1>
        <button style = {{color : isActive ? 'Green' : 'Gray' , fontWeight :'bolder'}} onClick={() => setIsActive(!isActive)}>
            Toggle
        </button>
    </div>
  )
}

export default Styles2;