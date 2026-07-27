import React from 'react';
import AddTodo from './components/AddTodo';
import Todos from './components/Todos';

function App() {
  return (
    <div style={{
      backgroundColor: '#eef2ff',
      width: '100%',
      maxWidth: '550px',
      margin: '0 auto',
      minHeight: '70vh',
      borderRadius: '16px',
      padding: '28px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
      border: '1px solid #c7d2fe',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <h1 style={{ 
        textAlign: 'center', 
        color: '#3730a3', 
        fontSize: '28px', 
        fontWeight: 'bold', 
        marginBottom: '24px' 
      }}>
        iTask - Manage your todos
      </h1>
      
      <AddTodo />
      <Todos />
    </div>
  );
}

export default App;