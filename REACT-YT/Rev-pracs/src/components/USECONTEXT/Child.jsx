import React from 'react'
import {ThemeContext} from './Parent';
import { useContext } from 'react';


function Child() {
    const {theme, setTheme} = useContext(ThemeContext);
  return (
    <div>
        <button onClick={() => setTheme(theme === 'light' ? "dark" : "light")}
            style={{background: theme === 'light' ? 'white' : "black", color: theme === 'light' ? 'black' : 'white'}}>
            {theme === 'light' ? "Change to Dark" : "Change to Light"}
        </button>
    </div>
  )
}

export default Child;