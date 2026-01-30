// -----------------------------
// Import React hooks
// -----------------------------
import { useState, useEffect } from "react";

// Import CSS for styling
import "./App.css";

function App() {
  // -----------------------------
  // State to store current task text
  // -----------------------------
  const [task, setTask] = useState("");

  // -----------------------------
  // State to store expiry date/time for the task
  // -----------------------------
  const [expiry, setExpiry] = useState("");

  // -----------------------------
  // State to store all tasks (todos)
  // Each task will have: text, expiry, created time, expired, completed
  // -----------------------------
  const [todos, setTodos] = useState([]);

  // -----------------------------
  // Function to add a new task
  // -----------------------------
  function addTask() {
    // Check if task or expiry is empty
    if (!task || !expiry) {
      alert("Please fill all fields");
      return;
    }

    // Create a new task object
    const newTask = {
      text: task,                       // task description
      expiry: expiry,                   // expiry datetime
      created: new Date().toLocaleString(), // time task was created
      expired: false,                   // initially not expired
      completed: false                  // initially not completed
    };

    // Add the new task to the list of todos
    setTodos([...todos, newTask]);

    // Clear input fields after adding
    setTask("");
    setExpiry("");
  }

  // -----------------------------
  // useEffect to check expiry every 1 second
  // -----------------------------
  useEffect(() => {
    // setInterval runs the code inside every 1000ms (1 second)
    const interval = setInterval(() => {
      setTodos(prevTodos =>
        prevTodos.map(todo => {
          // Get current time
          const now = new Date().getTime();
          // Convert task expiry to time
          const exp = new Date(todo.expiry).getTime();

          // If expiry is past current time, mark task as expired
          if (exp < now) {
            return { ...todo, expired: true };
          }

          // Otherwise, return task unchanged
          return todo;
        })
      );
    }, 1000);

    // Cleanup interval when component unmounts
    return () => clearInterval(interval);
  }, []);

  // -----------------------------
  // Function to delete a task
  // -----------------------------
  function deleteTask(index) {
    // Filter out the task at the given index
    setTodos(todos.filter((_, i) => i !== index));
  }

  // -----------------------------
  // Function to mark a task as completed
  // -----------------------------
  function completeTask(index) {
    setTodos(prevTodos =>
      prevTodos.map((todo, i) =>
        i === index ? { ...todo, completed: true } : todo
      )
    );
  }

  // -----------------------------
  // JSX to render UI
  // -----------------------------
  return (
    <div className="container">
      <h1>Todo App</h1>

      {/* Input for task text */}
      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)} // Update task state
      />

      {/* Input for task expiry date/time */}
      <input
        type="datetime-local"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)} // Update expiry state
      />

      {/* Button to add task */}
      <button onClick={addTask}>Add Task</button>

      {/* Display list of tasks */}
      <ul>
        {todos.map((todo, index) => (
          <li
            key={index} // unique key for each task
            className={`${todo.expired ? "expired" : ""} ${todo.completed ? "completed" : ""}`}
          >
            {/* Task text */}
            <strong>{todo.text}</strong>

            {/* Show status icons */}
            {todo.expired && <span> 🔴 Expired</span>}
            {todo.completed && <span> ✅ Completed</span>}

            {/* Show created and expiry times */}
            <p>Created: {todo.created}</p>
            <p>Expires: {new Date(todo.expiry).toLocaleString()}</p>

            {/* Buttons for delete and complete */}
            <div className="buttons">
              <button onClick={() => deleteTask(index)}>Delete</button>
              {!todo.completed && <button onClick={() => completeTask(index)}>Completed</button>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
