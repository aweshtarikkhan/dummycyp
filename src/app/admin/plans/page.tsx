export default function AdminPlansPage() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Insurance Plans</h1>
          <p className="text-slate-500 text-sm mt-1">Manage Health, Term, and Car insurance plans.</p>
        </div>
        <button className="bg-brand-700 text-white px-4 py-2 rounded-lg font-bold hover:bg-brand-800 transition-colors">
          + Add New Plan
        </button>
      </div>

      <div className="text-center py-20 bg-slate-50 border border-dashed border-slate-300 rounded-xl">
        <svg className="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        <h3 className="font-bold text-slate-600">Database Schema Required</h3>
        <p className="text-sm text-slate-500 mt-1">We need to set up the 'insurance_plans' table in Supabase first.</p>
      </div>
    </div>
  );
}
