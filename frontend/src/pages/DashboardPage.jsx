import { useEffect, useState } from 'react';
import api from '../api/client';
import StatCard from '../components/StatCard';
import UrbanMap from '../components/UrbanMap';

const DashboardPage = () => {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    api.get('/dashboard/summary').then((response) => setSummary(response.data));
  }, []);

  if (!summary) return <p className="text-slate-600">Loading dashboard...</p>;

  const openComplaints = summary.complaintHotspots.reduce((acc, item) => acc + item.count, 0);
  const activeWorkers = summary.workersLive.length;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active Workers" value={activeWorkers} tone="blue" />
        <StatCard label="Open Complaints" value={openComplaints} tone="rose" />
        <StatCard label="Fuel Projection (L)" value={summary.predictive.projectedFuelUsageLiters} tone="amber" />
        <StatCard label="Service Demand" value="High" tone="emerald" />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">Live Operations Map</h2>
          <p className="mb-3 text-xs text-slate-500">Workers and complaint hotspots (OpenStreetMap + Leaflet)</p>
          <UrbanMap workers={summary.workersLive} hotspots={summary.complaintHotspots} />
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="text-sm font-semibold text-slate-900">Municipal Hospitals</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {summary.doctorAvailability.slice(0, 6).map((doctor, idx) => (
                <li key={idx} className="flex items-center justify-between rounded-md bg-slate-50 p-2">
                  <span>{doctor.hospital_name} • {doctor.doctor_name}</span>
                  <span className={doctor.is_available ? 'text-emerald-600' : 'text-rose-600'}>
                    {doctor.is_available ? 'Available' : 'Unavailable'}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="text-sm font-semibold text-slate-900">School Issues</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {summary.schoolIssues.slice(0, 5).map((issue, idx) => (
                <li key={idx} className="rounded-md bg-slate-50 p-2">
                  <p className="font-medium">{issue.school_name}</p>
                  <p className="text-xs text-slate-600">{issue.issue_title} • {issue.issue_status}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
