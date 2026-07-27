import React, { useEffect, useState } from 'react';
import api from '../api';
import { TaskStatus, type TaskItem } from '../types';
interface TaskManagerProps {
  onLogout: () => void;
}

export const TaskManager: React.FC<TaskManagerProps> = ({ onLogout }) => {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      const { data } = await api.get<TaskItem[]>('/tasks');
      setTasks(data);
    } catch (err) {
      setError('Error al cargar las tareas.');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/tasks', {
        title,
        description,
        dueDate: new Date(dueDate).toISOString(),
        userId: '00000000-0000-0000-0000-000000000000', // El backend asigna el ID real desde el token JWT
      });
      setTitle('');
      setDescription('');
      setDueDate('');
      fetchTasks();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al crear tarea.');
    }
  };

  const handleStatusChange = async (task: TaskItem, newStatus: TaskStatus) => {
    try {
      await api.put(`/tasks/${task.id}`, {
        title: task.title,
        description: task.description,
        dueDate: task.dueDate,
        status: newStatus,
      });
      fetchTasks();
    } catch (err) {
      setError('Error al actualizar el estado.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError('Error al eliminar tarea.');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '30px auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Gestión de Tareas</h2>
        <button onClick={onLogout} style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}>
          Cerrar Sesión
        </button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Formulario de creación */}
      <form onSubmit={handleCreateTask} style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h3>Agregar Nueva Tarea</h3>
        <div style={{ display: 'grid', gap: '10px' }}>
          <input
            type="text"
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            placeholder="Descripción"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ padding: '8px' }}
          />
          <input
            type="datetime-local"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
            style={{ padding: '8px' }}
          />
          <button type="submit" style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
            Guardar Tarea
          </button>
        </div>
      </form>

      {/* Lista de tareas */}
      <div>
        <h3>Lista de Tareas</h3>
        {tasks.map((task) => (
          <div key={task.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '6px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4 style={{ margin: '0 0 5px 0' }}>{task.title}</h4>
              <p style={{ margin: '0 0 5px 0', color: '#666' }}>{task.description}</p>
              <small>Vence: {new Date(task.dueDate).toLocaleString()}</small>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task, Number(e.target.value))}
                style={{ padding: '6px' }}
              >
                <option value={TaskStatus.Pending}>Pendiente</option>
                <option value={TaskStatus.InProgress}>En Progreso</option>
                <option value={TaskStatus.Completed}>Completada</option>
              </select>
              <button onClick={() => handleDelete(task.id)} style={{ padding: '6px 12px', backgroundColor: '#ff4d4f', color: 'white', border: 'none', borderRadius: '4px' }}>
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};