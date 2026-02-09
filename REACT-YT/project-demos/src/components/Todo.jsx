import React, { useState } from 'react'
// import '../styles/style2.css';

function generateId(){
    return Math.floor(Math.random() * 10);
}

function Todo() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");

    const handleSubmit = () =>{
        if(input.trim()){
            setTodos((todos) => [
                ...todos,
                { id: generateId(), text: input }
            ]);
            setInput("");
        }
    }

    const removeTodo = (id) =>{
        setTodos((prev) => {
            return (
                prev.filter((todo) => todo.id !== id)
            );
        });
    };
  return (
    <div className='container'>
        <input type="text" placeholder='New Todo' value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={handleSubmit}>Submit</button>

        <ul className="todos-list">
            {todos.map(({id, text}) => {
                return (
                    <li key={id} className='todo'>
                        <span>{text}</span>
                        <button className='close' onClick={() => removeTodo(id)}>
                            X
                        </button>
                    </li>
                );
            })}
        </ul>
    </div>
  )
}

export default Todo