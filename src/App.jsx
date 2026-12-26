import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Добавление
  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  // Переключение статуса
  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // Удаление
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // ✏️ Редактирование текста задачи
  const editTodo = (id, newText) => {
    const trimmed = newText.trim();
    if (!trimmed) return;
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, text: trimmed } : t))
    );
  };

  // 🧹 Очистка выполненных
  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  // 🔢 Счётчик активных
  const activeCount = todos.filter((t) => !t.completed).length;

  // Фильтрация
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="app">
      <h1>Todo-лист</h1>

      <TodoForm onAdd={addTodo} />

      <div className="filters">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          Все
        </button>
        <button
          className={filter === 'active' ? 'active' : ''}
          onClick={() => setFilter('active')}
        >
          Активные
        </button>
        <button
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          Выполненные
        </button>
      </div>

      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />

      <div className="footer">
        <span className="counter">Активных задач: {activeCount}</span>
        <button
          className="clear-btn"
          onClick={clearCompleted}
          disabled={!todos.some((t) => t.completed)}
        >
          Очистить выполненные
        </button>
      </div>
    </div>
  );
}

export default App;