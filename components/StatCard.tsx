import { LucideIcon } from 'lucide-react'
export default function StatCard({ label, value, delta, icon: Icon, color = 'indigo' }: { label: string; value: string; delta?: string; icon: LucideIcon; color?: string }) {
  const bg: Record<string, string> = { indigo: 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600', emerald: 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600', amber: 'bg-amber-50 dark:bg-amber-950 text-amber-600', blue: 'bg-blue-50 dark:bg-blue-950 text-blue-600', purple: 'bg-purple-50 dark:bg-purple-950 text-purple-600' }
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-slate-500">{label}</div>
          <div className="text-2xl font-bold mt-1">{value}</div>
          {delta && <div className="text-xs text-emerald-600 mt-1 font-medium">{delta}</div>}
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${bg[color]}`}><Icon className="w-5 h-5" /></div>
      </div>
    </div>
  )
}
