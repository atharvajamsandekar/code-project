const toneClasses = {
  blue: 'text-blue-600',
  emerald: 'text-emerald-600',
  amber: 'text-amber-600',
  rose: 'text-rose-600',
};

const StatCard = ({ label, value, tone = 'blue' }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <p className="text-xs uppercase text-slate-500">{label}</p>
    <p className={`mt-1 text-2xl font-semibold ${toneClasses[tone] || toneClasses.blue}`}>{value}</p>
  </div>
);

export default StatCard;
