import React, {useState} from 'react';

function useState1(){
    const initialState = 0;
    const [num, setNum] = useState(initialState);
    const [dark, setDark] = useState(false);
    const [name, setName] = useState("");

    const [item, setItem] = useState("");
    const [list, setList] = useState([]);

    const [data, setData] = useState([]); 
    const [user, setUser] = useState("");
    const [email, setEmail] = useState("");

    const handleClick = () =>{
        setNum((prevNum)=> prevNum + 1)
    };

    // const changeName = (event) =>{
    //     setName(event.target.value);
    // };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (item.trim()) {
            setList((prev) => [...prev, item]);
            setItem(""); // Clear the input field after submission
        }
        event.preventDefault();
    }

    const formSubmit = (e) =>{
        e.preventDefault();
        if(user.trim() && email.trim()){
            // setData((prev) => [...prev, { user: user, email: email }]);
            setData((prev) => [...prev, {user, email}])
            setUser("");
            setEmail("");
        }else{
            alert("Enter Both name and email");
        }
    }
    
    return (
       <div>
            <h1>State Examples</h1>
            <div>
                <h2>Number Example</h2>
                <h3>Num : {num}</h3>
                <button onClick={handleClick}>Increment</button>
            </div>
            <div>
                <h2>Boolean Example</h2>
                <h3> {dark ? "Dark" : "Light"}</h3>
                <button onClick={() => setDark((prevDark) => !prevDark)}>
                    Toggle Dark Mode
                </button>
            </div>
            <div>
                <h2>String Example</h2>
                <h3>Name : {name}</h3>
                <input type="text" value={name} placeholder='Enter Name' onChange={(event) => setName(event.target.value)} />
            </div>
            <div>
                <h2>Object Example</h2>
                <h3>List:</h3>
                <ol>
                    {list.map((li, index) => (
                        <li key={index}>{li}</li>
                    ))}
                </ol>
                <input type="text" placeholder='Enter Item' value={item} onChange={(event) => setItem(event.target.value)} />
                <button onClick={handleSubmit}>Save</button>
            </div>
            <div>
                <h2>Object Example 2</h2>
                <h3>Details: </h3>
                <ol>
                    {data.map((d, index) =>(
                        <li key={index}>User : {d.user} <br /> Email: {d.email}</li>
                    ))}
                </ol>

                <form onSubmit={formSubmit}>
                    <input type="text" value={user} placeholder='Enter user name' onChange={(e) => setUser(e.target.value)} />
                    <input type="text" value={email} placeholder='Enter user email' onChange={(e) => setEmail(e.target.value)} />
                    <button type='submit'>Submit</button>
                </form>
            </div>
       </div> 
    )
}
export default useState1;
