
import { useState, useEffect, useCallback } from 'react';
import Login from './components/Login';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from './services/api';

import './App.css';

function App() {
  const [token, setToken] = useState(
    () => sessionStorage.getItem('token') || ''
  );

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadTasks = useCallback(async () => {
    if (!token) return;

    try {
      setLoading(true);
      setError('');

      const data = await getTasks(token);
      setTasks(data);
    } catch (err) {
      setError(err.message);

      if (err.message.includes('Unauthorized')) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleLogin = (accessToken) => {
    sessionStorage.setItem('token', accessToken);
    setToken(accessToken);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    setToken('');
    setTasks([]);
  };

  const handleCreateTask = async (task) => {
    try {
      setError('');
      await createTask(token, task);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateTask = async (id, task) => {
    try {
      setError('');
      await updateTask(token, id, task);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError('');
      await deleteTask(token, id);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!token) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>AI Task Assistant</h1>
          <p>Manage your tasks with AI-powered recommendations.</p>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <section className="dashboard-stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <span>Pending</span>
            <h2>
              {tasks.filter((task) => task.status === 'pending').length}
            </h2>
          </div>

          <div className="stat-card">
            <span>Completed</span>
            <h2>
              {tasks.filter((task) => task.status === 'completed').length}
            </h2>
          </div>
        </section>

        <section className="dashboard-panel">
          <TaskForm token={token} onSubmit={handleCreateTask} />
        </section>

        <section className="dashboard-panel">
          {loading ? (
            <p>Loading tasks...</p>
          ) : (
            <TaskList
              tasks={tasks}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          )}
        </section>

        {error && <p className="error-message">{error}</p>}
      </main>
    </div>
  );
}

export default App;
