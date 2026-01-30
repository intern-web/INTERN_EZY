import React, { useEffect, useState } from 'react'
import "./App.css"

const App = () => {

  const[task,setTask] = useState("");
  const[expiry,setExpiry] = useState("");
  const[todos,setTodos] = useState([]);

  function addTask(){
    if(!task || !expiry)
    {
      alert("Please Fill All the fields");
      return;
    }
    const newTask = {
      text: task,
      expiry: expiry,
      created: new Date().toLocaleString(),
      expired:false,
      completed:false
    }

    setTodos([...todos,newTask])

    setTask("");
    setExpiry("");    
  }
  useEffect(()=>{
    const interval = setInterval(()=>{
      setTodos(prevTodos => prevTodos.map(todo =>{
        const now = new Date().getTime();
        const exp = new Date(todo.expiry).getTime();
        if(exp<now){
          return {...todo,expired:true};
        }
        return todo;
      })
    );
  },1000);

    return () => clearInterval(interval);
  },[]);



  function deleteTask(index){
      setTodos(todos.filter((_,i)=> i!==index));
    }
  function completeTask(index){
    setTodos(prevTodos =>
      prevTodos.map((todo,i)=>
        i === index ? {...todo,completed: true} : todo
      )
    );
  }

  return (
    <div className='container'>
      <h1>Todo List App</h1>

      <input
      type='text'
      placeholder='ENTER YOUR TASK'
      value={task}
      onChange={(e) => setTask(e.target.value)}
      />

      <input
      type='datetime-local'
      value={expiry}
      onChange={(e) => setExpiry(e.target.value)}/>

      <button onClick={addTask}>Add Task</button>
      <ul>
        {todos.map((todo,index) => (
          <li key={index}
           className={`${todo.expired ? 'expired': ""} ${todo.completed ? 'completed': ""}`}  
          >
            <strong>{todo.text}</strong>

            {todo.expired && <span> X EXPIRED</span>}
            {todo.completed && <span> ✓ COMPLETED</span>}

            <p>Created : {todo.created}</p>
            <p>Expires : {new Date(todo.expiry).toLocaleString()}</p>
            <div className="buttons">
              <button onClick={()=>deleteTask(index)}>Delete</button>
              {!todo.completed &&<button onClick={() => completeTask(index)}>Completed</button>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App