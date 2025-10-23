import React, { useState } from 'react';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a todo app', completed: false },
    { id: 3, text: 'Master JavaScript', completed: true }
  ]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>My Todo List</h1>
          <p className="subtitle">Stay organized and productive</p>
        </header>
        
        <AddTodo onAdd={addTodo} />
        
        <TodoList 
          todos={todos}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
        />
        
        {todos.length > 0 && (
          <div className="footer">
            <div className="stats">
              <span>{totalCount - completedCount} remaining</span>
              <span>{completedCount} completed</span>
            </div>
            {completedCount > 0 && (
              <button className="clear-btn" onClick={clearCompleted}>
                Clear Completed
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
