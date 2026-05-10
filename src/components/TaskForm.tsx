import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { CreateTaskInput } from '../services/api';

interface TaskFormProps {
  onAdd: (task: CreateTaskInput) => Promise<void>;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      await onAdd({ title, content: content.trim() || undefined });
      setTitle('');
      setContent('');
    } catch (error) {
      console.error('Failed to add task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-form-input"
        placeholder="Task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        className="task-form-input"
        placeholder="Description (optional)..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button 
        type="submit" 
        className="task-form-submit" 
        disabled={isSubmitting || !title.trim()}
      >
        <Plus size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
        {isSubmitting ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
};

export default TaskForm;
