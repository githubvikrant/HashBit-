import React, { useState } from 'react';
import './App.css'; // import the CSS

function TodoApp() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    const trimmed = task.trim();
    if (trimmed === '') return;

    const updatedTasks = [...tasks, trimmed].sort((a, b) =>
      a.localeCompare(b)
    );
    setTasks(updatedTasks);
    setTask('');
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated.sort((a, b) => a.localeCompare(b)));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="todo-container">
      <h2>Todo List</h2>

      <input
        type="text"
        className="todo-input"
        value={task}
        placeholder="Enter new task"
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className="todo-button" onClick={addTask}>Add</button>

      <ul className="todo-list">
        {tasks.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
