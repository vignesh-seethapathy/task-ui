import React from 'react';
import { Trash2, Check } from 'lucide-react';
import type { Task } from '../services/api';

interface TaskItemProps {
  task: Task;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  return (
    <div className="task-item">
      <div className="task-item-content">
        <div 
          className={`task-checkbox ${task.completed ? 'completed' : ''}`}
          onClick={() => onToggle(task.id, !task.completed)}
        >
          {task.completed && <Check size={14} color="white" />}
        </div>
        <div className="task-item-text">
          <span className={`task-title ${task.completed ? 'completed' : ''}`}>
            {task.title}
          </span>
          {task.content && (
            <span className="task-description">{task.content}</span>
          )}
        </div>
      </div>
      <div className="task-actions">
        <button 
          className="action-btn delete" 
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
