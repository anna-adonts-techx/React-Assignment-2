// src/App.jsx
import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css'; // Import your main CSS file

function App() {
  // 1. Task Management State (Loads from localStorage or starts empty)
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('todoTasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Could not load tasks from storage:", error);
      return [];
    }
  });

  // 2. Filter State
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'completed'

  // 3. Theme State
  const [theme, setTheme] = useState('light'); // 'light', 'dark'

  // --- Side Effects (useEffect) ---
  
  // A. Save tasks to LocalStorage whenever the 'tasks' array changes
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]); 

  // B. Apply theme class to the document body for global styling
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);
  
  // --- Core Task Logic ---

  // Required: Add new tasks (Title & Priority)
  const addTask = (title, priority) => {
    if (!title.trim()) return;
    const newTask = {
      id: Date.now(), // Unique ID
      title: title.trim(),
      completed: false,
      priority: priority // Low, Medium, High
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
  };
  
  // Required: Mark tasks as complete/pending
  const toggleComplete = (id) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Required: Delete tasks permanently
  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  // Required: Edit tasks
  const editTask = (id, newTitle, newPriority) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id
          ? { ...task, title: newTitle.trim(), priority: newPriority }
          : task
      )
    );
  };
  
  // Required: Theme toggle
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  // --- Advanced Feature: Task Filtering ---
  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') {
      return task.completed;
    }
    if (filter === 'pending') {
      return !task.completed;
    }
    return true; // 'all' filter
  });

  return (
    <div className={`todo-app-container`}>
      <header>
        <h1>My To-Do List</h1>
        {/* Theme Toggle */}
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </header>
      
      {/* 4. Filter Bar */}
      <div className="filter-bar">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>All Tasks ({tasks.length})</button>
        <button onClick={() => setFilter('pending')} className={filter === 'pending' ? 'active' : ''}>Pending</button>
        <button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''}>Completed</button>
      </div>

      {/* 5. Add Task Form */}
      <TodoForm addTask={addTask} /> 

      {/* 6. Task List */}
      <TodoList 
        tasks={filteredTasks} 
        toggleComplete={toggleComplete}
        deleteTask={deleteTask}
        editTask={editTask}
      /> 
    </div>
  );
}

export default App;