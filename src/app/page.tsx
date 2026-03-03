import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">CrisisVault: Dementia Legal Defense</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop receiving sudden legal notices (divorce filings, eviction) w</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Adult children (45-65) managing elderly parents with cognitive decline who are facing imminent legal or housing emergencies who protect parent\'s assets from predatory legal actions</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Adult children (45-65) managing elderly parents with cognitive decline who are facing imminent legal or housing emergencies</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Receiving sudden legal notices (divorce filings, eviction) with 48-72 hour response deadlines</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Emergency 48-hour mode: Prioritized document upload queue with automated SMS/email reminders to family members and auto-tagging of urgent documents</h3><p className="text-slate-400 text-sm">Streamline your workflow with emergency 48-hour mode: prioritized document upload queue with automated sms/email reminders to family members and auto-tagging of urgent documents.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Capacity timeline visualization: Interactive chronological chart linking medical records, video evidence, and legal documents to prove mental state at specific dates for court presentations</h3><p className="text-slate-400 text-sm">Streamline your workflow with capacity timeline visualization: interactive chronological chart linking medical records, video evidence, and legal documents to prove mental state at specific dates for court presentations.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Jurisdiction-specific legal checklists: Dynamic task lists for Ohio (expandable) covering divorce dementia protocols, guardianship filing requirements, and emergency asset protection steps</h3><p className="text-slate-400 text-sm">Streamline your workflow with jurisdiction-specific legal checklists: dynamic task lists for ohio (expandable) covering divorce dementia protocols, guardianship filing requirements, and emergency asset protection steps.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">CrisisVault: Dementia Legal Defense</h2><p className="text-slate-300 mb-6">Emergency document organizer that creates legally defensible mental capacity timelines for families facing sudden legal </p></div></section>
    </main>
  );
}
