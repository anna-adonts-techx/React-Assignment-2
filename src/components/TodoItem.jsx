// src/components/TodoItem.jsx
import React, { useState } from 'react';

function TodoItem({ task, toggleComplete, deleteTask, editTask }) {
  // Local state to manage editing mode
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editPriority, setEditPriority] = useState(task.priority);

  const handleSave = () => {
    if (editTitle.trim()) {
      editTask(task.id, editTitle, editPriority); // Call parent function
      setIsEditing(false); // Exit editing mode
    }
  };

  return (
    // Priority and completion are used for styling
    <div className={`todo-item ${task.priority.toLowerCase()} ${task.completed ? 'completed' : ''}`}>
      
      {isEditing ? (
        // Editing View
        <div className="edit-mode">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <button onClick={handleSave} disabled={!editTitle.trim()}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        // Display View
        <>
          <span className="task-title" onClick={() => toggleComplete(task.id)}>
            [{task.priority.toUpperCase()}] {task.title}
          </span>
          
          <div className="actions">
            {/* Toggle Complete/Pending */}
            <button 
              onClick={() => toggleComplete(task.id)}
              className="action-complete"
            >
              {task.completed ? 'Pending' : 'Complete'}
            </button> 
            
            <button onClick={() => setIsEditing(true)} className="action-edit">Edit</button> 
            
            <button onClick={() => deleteTask(task.id)} className="action-delete">Delete</button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;