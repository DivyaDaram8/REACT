import React, { useState } from 'react';

// Main component that controls login and logout behavior
function LoginControl() {
  // State to track if user is logged in or not
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  // Function to log in the user
  const loginUser = () => {
    setIsUserLoggedIn(true); // Set login state to true
  };

  // Function to log out the user
  const logoutUser = () => {
    setIsUserLoggedIn(false); // Set login state to false
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      {/* Show message based on login state */}
      <h1>{isUserLoggedIn ? 'Welcome, User!' : 'Please log in'}</h1>

      {/* Conditionally render login or logout button */}
      {isUserLoggedIn ? (
        // We pass logoutUser as a prop to LogoutButton
        // Because child components like LogoutButton can't access parent logic directly!
        <LogoutButton logoutUser={logoutUser} />
      ) : (
        // Same here, pass loginUser as a prop to LoginButton
        <LoginButton loginUser={loginUser} />
      )}
    </div>
  );
}

// Login button component that calls the loginUser function when clicked
// This loginUser function came from the parent via props
function LoginButton({ loginUser }) {
  return <button onClick={loginUser}>Login</button>;
}

// Logout button component that calls the logoutUser function when clicked
// Again, this function was passed down from the parent
function LogoutButton({ logoutUser }) {
  return <button onClick={logoutUser}>Logout</button>;
}

export default LoginControl;
