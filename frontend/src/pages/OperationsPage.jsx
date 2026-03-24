const OperationsPage = () => {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-sm font-semibold text-slate-900">Vehicle Route & Fuel Tracking</h2>
        <p className="mt-2 text-sm text-slate-600">
          Upload fuel bills, track route points, and verify receipts through AI fake bill detection APIs.
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="text-sm font-semibold text-slate-900">Before / After Infrastructure Proof</h2>
        <p className="mt-2 text-sm text-slate-600">
          Municipal workers upload geo-tagged before and after photos for audit-ready completion proof.
        </p>
      </div>
    </div>
  );
};

export default OperationsPage;
