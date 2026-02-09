import React, { useState } from 'react'
import AdminPanel from './AdminPanel';

function CondRend1() {
    const [isValid, setIsValid] = useState(false);

    const isLoggedIn = true;
  return (
    <div>
        <div>
            <h1>Conditional Rendering</h1>
            {/* {isValid ? <CompA/> : <CompB />}  */}
            {/* Where CompA and CompB are the components, CompA will display if isValid is true, and if false CompB will dispaly */}
            {isValid ? "Valid" : "Not Valid"}
        </div>
        <div>
            <h1>Short circuit </h1>
            {isLoggedIn && <AdminPanel/>}
        </div>

    </div>
  )
}

export default CondRend1