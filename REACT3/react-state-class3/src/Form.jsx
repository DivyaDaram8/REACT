import { useState } from "react";

export default function Form(){
    // let [fullName, setFullName] = useState("");
    // let [userName, setUserName] = useState("");
    let [formData, setFormData] = useState({
        fullName:"",
        userName:"",
        password:""
    });

    // let handleNameChange = (event) =>{
    //     // console.log(event.target.value);
    //     setFullName(event.target.value);
    // }
    // let handleUserName = (event) =>{
    //     setUserName(event.target.value);
    // }

    let handleInputChange = (event) =>{
        let fieldName = event.target.name;
        let newValue = event.target.value;
        // console.log(newValue);

        setFormData((currData) =>{
            return {...currData, [fieldName]: newValue};//spreading current data
        });
    };

    let handleSubmit =(event) =>{
        event.preventDefault();
        console.log(formData);
        setFormData({
            fullName:"",
            userName:"",
            password:"",
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullName">Full Name</label>
            <input 
            placeholder="enter full name" 
            type="text" 
            value={formData.fullName} 
            id="fullName"
            name="fullName"
            onChange={handleInputChange}
            />
            <br /><br /><br />
            <label htmlFor="userName">username </label>
            <input 
            placeholder="enter user name" 
            type="text" 
            value={formData.userName} 
            id="userName"
            name="userName"
            onChange={handleInputChange} 
            /><br />
            <br />
            <br />
            <label htmlFor="password">Password</label>
            <input 
            placeholder="enter password" 
            type="password" 
            value={formData.password} 
            id="password"
            name="password"
            onChange={handleInputChange} 
            />
            <button>Submit</button>
        </form>
    );
}