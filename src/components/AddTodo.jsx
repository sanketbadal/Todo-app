import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todo/todoSlice';

function AddTodo() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    dispatch(addTodo(input));
    setInput('');
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e1b4b', marginBottom: '8px' }}>
        Add a Todo
      </h2>
      <form onSubmit={addTodoHandler} style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Enter your task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '20px',
            border: '1px solid #c7d2fe',
            outline: 'none',
            fontSize: '15px'
          }}
        />
        <button 
          type="submit"
          style={{
            padding: '10px 20px',
            borderRadius: '20px',
            border: 'none',
            backgroundColor: '#4f46e5',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default AddTodo;