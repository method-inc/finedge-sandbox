import { AccountSummary } from './components/AccountSummary'

const DEMO_ACCOUNT_ID = 'acc_001'

export function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-blue-700 tracking-tight">FinEdge</span>
            <span className="text-xs text-gray-400 font-medium uppercase tracking-widest ml-1">Dashboard</span>
          </div>
          <nav className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="text-blue-700 font-medium">Overview</a>
            <a href="#" className="hover:text-gray-800 transition-colors">Transactions</a>
            <a href="#" className="hover:text-gray-800 transition-colors">Statements</a>
            <a href="#" className="hover:text-gray-800 transition-colors">Settings</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Account Overview</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AccountSummary accountId={DEMO_ACCOUNT_ID} />

          {/* TRAIN-42: Recent Transactions panel — to be implemented */}
          <div className="rounded-lg border-2 border-dashed border-gray-200 bg-white p-6 flex flex-col items-center justify-center text-gray-400 min-h-48">
            <span className="text-sm font-medium">Recent Transactions</span>
            <span className="text-xs mt-1">Coming soon — TRAIN-42</span>
          </div>
        </div>
      </main>
    </div>
  )
}
