import { useState } from "react";
interface Todo {
  id: number;
  task : string;
  completed: boolean;
}

function Todo() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState<string>("");

  const handleClick = (event: React.FormEvent) =>{
    event.preventDefault();
    if(task.trim() === "") return;
    const newTodo: Todo = {
      id: Date.now(),
      task: task,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setTask("");
  }
  return (
    <div>
      <h2>Todo - List</h2>
      <input type="text" value={task} placeholder="Enter task" onChange={(event) => setTask(event.target.value)}/>
      <button onClick={handleClick}>Add</button>

      <ul>
        {todos.map((todo)=> {
          return (
            <li key={todo.id}>{todo.task} </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Todo;