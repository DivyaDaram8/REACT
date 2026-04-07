import React, { createContext, useState } from 'react';
import Child from './Child'; // Ensure the correct path to the Child component

export const ThemeContext = createContext();

function Parent() {
    const [theme, setTheme] = useState('light');
  return (
    <div>
        <ThemeContext.Provider value = {{theme, setTheme}}>
            <Child />
        </ThemeContext.Provider>
    </div>
  );
};

export default Parent;