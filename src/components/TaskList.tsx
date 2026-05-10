import React, { useEffect, useState } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from '../services/api';
import type { Task, CreateTaskInput } from '../services/api';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks. Is the server running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (newTask: CreateTaskInput) => {
    const createdTask = await createTask(newTask);
    setTasks([createdTask, ...tasks]);
  };

  const handleToggleTask = async (id: number, completed: boolean) => {
    try {
      // Optimistic update
      setTasks(tasks.map(t => t.id === id ? { ...t, completed } : t));
      await updateTask(id, { completed });
    } catch (err) {
      // Rollback on error
      console.error('Failed to update task:', err);
      fetchTasks();
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      // Optimistic update
      setTasks(tasks.filter(t => t.id !== id));
      await deleteTask(id);
    } catch (err) {
      // Rollback on error
      console.error('Failed to delete task:', err);
      fetchTasks();
    }
  };

  if (loading && tasks.length === 0) {
    return (
      <div className="spinner-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      <TaskForm onAdd={handleAddTask} />
      
      {error && (
        <div style={{ color: 'var(--danger-color)', marginBottom: '1rem', textAlign: 'center' }}>
          {error}
        </div>
      )}

      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="task-list-empty">No tasks yet. Add one above!</div>
        ) : (
          tasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={handleToggleTask} 
              onDelete={handleDeleteTask} 
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
