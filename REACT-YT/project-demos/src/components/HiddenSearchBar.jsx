import { useState } from 'react';
import { FaSearch } from "react-icons/fa";
// import '../styles/style6.css';

function HiddenSearchBar() {
  const [showInput, setShowInput] = useState(false);

  return (
    <section
    >
      {showInput ? (
        <input 
          type="text" 
          placeholder='search'  
        />
      ) : (
        <FaSearch onClick={(e) => {
          setShowInput(true);
        }} />
      )}
    </section>
  );
}

export default HiddenSearchBar;
