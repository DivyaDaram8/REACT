import {useState} from "react";

function Toggle() {
    const [isDarkMode, setIsDarkMode] = useState(false); // Initialize isDarkMode state variable
    return (
        <>
            <p>
                Now you are in: {isDarkMode ? "Dark Mode" : "Light Mode"}
            </p>
            <button onClick ={() => setIsDarkMode(!isDarkMode)}>
            {isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            </button>
        </>
    );
}

export default Toggle;