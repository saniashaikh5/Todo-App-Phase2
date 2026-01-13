import React, { useState, useEffect } from 'react';

function TaskForm({ task = null, onSubmit, onCancel }) {
  const [title, setTitle] = useState(task ? task.title : '');
  const [description, setDescription] = useState(task ? task.description : '');
  const [completed, setCompleted] = useState(task ? task.completed : false);
  const [message, setMessage] = useState('');

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setCompleted(task.completed);
    }
  }, [task]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    const token = localStorage.getItem('accessToken');
    if (!token) {
      setMessage('You need to be logged in to create/edit tasks.');
      return;
    }

    const method = task ? 'PUT' : 'POST';
    const endpoint = task ? `${apiUrl}/tasks/${task.id}` : `${apiUrl}/tasks/`;

    try {
      const response = await fetch(endpoint, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description, completed }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to save task');
      }

      const savedTask = await response.json();
      onSubmit(savedTask); // Notify parent component
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div>
      <h3>{task ? 'Edit Task' : 'Create New Task'}</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Title:
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Description:
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>
        </div>
        {task && ( // Only show completed checkbox when editing existing tasks
          <div>
            <label>
              <input
                type="checkbox"
                checked={completed}
                onChange={(e) => setCompleted(e.target.checked)}
              />
              Completed
            </label>
          </div>
        )}
        <button type="submit">Save Task</button>
        {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
      </form>
      {message && <p style={{ color: 'red' }}>{message}</p>}
    </div>
  );
}

export default TaskForm;
