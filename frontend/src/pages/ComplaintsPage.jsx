import { useEffect, useState } from 'react';
import api from '../api/client';

const ComplaintsPage = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    api.get('/complaints').then((res) => setComplaints(res.data));
  }, []);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="text-sm font-semibold text-slate-900">Citizen Complaints (Location Tagged)</h2>
      <ul className="mt-4 space-y-2">
        {complaints.map((item) => (
          <li key={item.id} className="rounded-md bg-slate-50 p-3">
            <p className="font-medium text-slate-800">{item.title}</p>
            <p className="text-sm text-slate-600">{item.description}</p>
            <p className="mt-1 text-xs text-slate-500">
              {item.category} • ({item.location_lat}, {item.location_lng}) • {item.status}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ComplaintsPage;
