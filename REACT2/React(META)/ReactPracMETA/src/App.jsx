import Example from './components/Example';
import HooksExUseState from './components/HooksExUseState';
import PropsEx from './components/PropsEx';
import Toggle from './components/Toggle';
import ArraysEx from './components/ArraysEx';
import HooksEx1 from './components/HooksEx1';
import PropsEx2 from './components/PropsEx2';
import {Routes, Route, Link} from "react-router-dom";
import HomePage  from './components/HomePage';
import ContactPage from './components/ContactPage';
import LoginControl from './components/LoginControl';
import MyVideo from './components/MediaPlayer';
import React from 'react';
import SongSelection from './components/SongSelection';
import Calculator from './components/Calculator';


function App() {
  const [fruits] = React.useState([
    { fruitName: 'apple', id: '1' },
    { fruitName: 'banana', id: '2' },
    { fruitName: 'orange', id: '3' },
  ]);

  // Ternary operator example
  const isLoggedIn = true;

  // Logical AND example
  // const val = prompt('Type anything but 0'); 

  // Props-based + element variables + if-else logic
  const day = new Date().getDay(); // 0 = Sunday, 6 = Saturday
  const weekday = day >= 1 && day <= 5;
  const weekend = day === 0 || day === 6;
  let message;

  if (weekday) {
    message = <p>Get it done!</p>;
  } else if (weekend) {
    message = <p>Get some rest!</p>;
  } else {
    message = <p>Invalid day value.</p>;
  }

  
  return (
    <>
      {/* <Example />
      <hr />
      <PropsEx name="John" age={30} />
      <PropsEx name="Jane" age={25} />
      <PropsEx name="Doe" age={40} />
      <hr />
      <HooksExUseState />
      <hr />
      <Toggle />
      <hr /> */}
      {/* <ArraysEx />
      <HooksEx1 /> */}
      
      {/* <PropsEx2 fruits ={fruits}/> */}
      {/* <nav>
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes> */}

      {/* Conditional Rendering Examples */}
      {/*
      <div>
        <h1>Conditional Rendering Examples</h1>

        {/* Ternary Operator 
        <h2>{isLoggedIn ? 'Welcome back!' : 'Please log in.'}</h2>

        {/* Logical AND Operator 
        <h3>Logical AND Example</h3>
        {val !== '0' && <p>Yay! You didn’t type 0</p>}

        {/* If-Else + Props-Based + Element Variables 
        <h3>Current Message Based on Day</h3>
        {message}
      </div> */}


        {/* <LoginControl /> */}



        {/* <MyVideo /> */}


      {/* <h1>Song Selection</h1> */}
        {/* <SongSelection /> */}


        <Calculator />

    </>
  )
}

export default App
