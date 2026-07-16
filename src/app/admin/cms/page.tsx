export default function AdminCMSPage() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Content Management System (CMS)</h1>
          <p className="text-slate-500 text-sm mt-1">Manage FAQs, Testimonials, and Website Content.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Testimonials */}
        <div className="border border-slate-200 rounded-xl p-5 hover:border-brand-500 transition-colors group cursor-pointer">
          <div className="w-10 h-10 bg-brand-50 text-brand-700 rounded-lg flex items-center justify-center mb-3 group-hover:bg-brand-700 group-hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="font-bold text-slate-800 mb-1">Testimonials</h3>
          <p className="text-sm text-slate-500">Add or edit customer reviews displayed on the homepage.</p>
        </div>

        {/* FAQs */}
        <div className="border border-slate-200 rounded-xl p-5 hover:border-brand-500 transition-colors group cursor-pointer">
          <div className="w-10 h-10 bg-brand-50 text-brand-700 rounded-lg flex items-center justify-center mb-3 group-hover:bg-brand-700 group-hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-bold text-slate-800 mb-1">FAQs</h3>
          <p className="text-sm text-slate-500">Manage Frequently Asked Questions for different insurance types.</p>
        </div>
      </div>

      <div className="text-center py-10 mt-6 bg-slate-50 border border-dashed border-slate-300 rounded-xl">
        <h3 className="font-bold text-slate-600">Under Construction</h3>
        <p className="text-sm text-slate-500 mt-1">Database setup required for CMS tables.</p>
      </div>
    </div>
  );
}
