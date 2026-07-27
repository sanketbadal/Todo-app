import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo } from '../features/todo/todoSlice';

function Todos() {
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  return (
    <div>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1e1b4b', marginBottom: '12px' }}>
        Your Todos
      </h2>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {todos.length === 0 ? (
          <p style={{ color: '#6b7280', fontSize: '14px' }}>No todos to display</p>
        ) : (
          todos.map((todo) => (
            <li
              key={todo.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#ffffff',
                padding: '10px 16px',
                borderRadius: '8px',
                marginBottom: '10px',
                border: '1px solid #e0e7ff',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
              }}
            >
              <span style={{ fontSize: '15px', color: '#1f2937' }}>{todo.text}</span>
              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                style={{
                  padding: '6px 14px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#4f46e5',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Todos;