// src/components/TodoForm.jsx
import React, { useState } from 'react';

function TodoForm({ addTask }) {
  // Local state for form inputs
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium'); // Default priority

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    if (title.trim()) {
      addTask(title, priority);
      setTitle(''); // Reset state after submission
      setPriority('Medium');
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task title..."
        value={title} // Controlled value
        onChange={(e) => setTitle(e.target.value)} // State update
        aria-label="Task title"
      />
      
      {/* Extra Feature: Priority assignment */}
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="Low">Low Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="High">High Priority</option>
      </select>
      
      <button type="submit" disabled={!title.trim()}>Add Task</button>
    </form>
  );
}

export default TodoForm;