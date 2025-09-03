// App.jsx
import React, { useState, useEffect } from 'react';
import ToDoHeader from './components/ToDoHeader';
import ToDoBody from './components/ToDoBody';

const TASKS_KEY = 'tasks';
const FILTER_KEY = 'filter';

const App = () => {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(TASKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error('Failed to parse tasks from localStorage', e);
      return [];
    }
  });

  const [filter, setFilter] = useState(() => {
    try {
      return localStorage.getItem(FILTER_KEY) || 'all';
    } catch {
      return 'all';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('Failed to save tasks', e);
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(FILTER_KEY, filter);
    } catch {}
  }, [filter]);

  const addTask = (text) => {
    if (!text || text.trim() === '') return;
    const newTask = { id: Date.now(), text: text.trim(), completed: false };
    setTasks(prev => [...prev, newTask]);
  };

  const onToggleTask = (id, checked) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: checked } : t)));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="App">
      <ToDoHeader onAddTask={addTask} />
      <ToDoBody
        tasks={tasks}
        onToggleTask={onToggleTask}
        onDeleteTask={deleteTask}
        filter={filter}
        setFilter={setFilter}
      />
    </div>
  );
};

export default App;
