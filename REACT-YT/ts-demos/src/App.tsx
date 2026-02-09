// import User from "./components/User"
// import User1 from "./components/User1"
// import User2 from "./components/User2";
// import Button from "./components/Button"

import { useState } from "react"
import EventHandling from "./components2/EventHandling";

// import UserProfile from "./components2/UserProfile";
// import Counter from "./components2/Counter"

// import UserInfo from "./components/UserInfo"
// import AdminInfo from "./components/AdminInfo"
// import type { Usertypes, AdminTypes } from "./types";

// import Todo from "./components2/Todo";

// import Form from "./components2/Form";
// import FocusInput from "./components2/FocusInput";

// import ContactForm from "./components2/ContactForm";

function App() {
  //  const user : Usertypes = {
  //     id: 1,
  //     name : "Divi",
  //     email : "div@gmail.com"
  // };
  // const admin : AdminTypes= {
  //   id: 2,
  //   name: "div",
  //   email: "div1@gmail.com",
  //   role: "admin",
  //   lastlogin: new Date(),
  // };

  const [] = useState([]);
  return (
    <div>
      {/* <User name = 'alex' age = {20} />
      <User1>
          <p>Hello There</p>
          <i>How's you buddy</i>
      </User1>
      <User2 name = "Divi" age ={21} /> */}

      {/* <Button 
        label = 'click'
        onClick ={() => alert("Clicked")}
        disabled = {false} 
        /> */}
{/* 
------------------------------------------
        <UserInfo user ={user} />
        <AdminInfo admin = {admin} /> */}




        {/* <Counter /> */}


      {/* <UserProfile /> */}

      {/* <Todo /> */}

      {/* <Form /> */}

      {/* <FocusInput /> */}

      {/* <ContactForm /> */}

      <EventHandling />

    </div>
  )
}

export default App