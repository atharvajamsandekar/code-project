import { useEffect, useState } from 'react';
import api from '../api/client';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    api.get('/tasks').then((res) => setTasks(res.data));
  }, []);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="text-sm font-semibold text-slate-900">Task Assignment & Tracking</h2>
      <div className="mt-4 overflow-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr>
              <th className="pb-2">Task</th>
              <th className="pb-2">Worker</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Priority</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-t border-slate-100">
                <td className="py-2">{task.title}</td>
                <td className="py-2">{task.assigned_worker_name || 'Unassigned'}</td>
                <td className="py-2">{task.status}</td>
                <td className="py-2">{task.priority}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TasksPage;
