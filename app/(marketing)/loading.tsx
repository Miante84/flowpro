export default function MarketingLoading() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 animate-pulse">
      <div className="border-b border-slate-100 dark:border-slate-800 h-16" />
      <div className="max-w-4xl mx-auto px-6 py-32 text-center space-y-6">
        <div className="h-6 w-40 bg-slate-100 dark:bg-slate-900 rounded-full mx-auto" />
        <div className="h-14 w-3/4 bg-slate-200 dark:bg-slate-800 rounded mx-auto" />
        <div className="h-6 w-2/3 bg-slate-100 dark:bg-slate-900 rounded mx-auto" />
        <div className="flex gap-3 justify-center pt-4">
          <div className="h-10 w-32 bg-indigo-200 dark:bg-indigo-900 rounded-lg" />
          <div className="h-10 w-28 bg-slate-200 dark:bg-slate-800 rounded-lg" />
        </div>
      </div>
    </div>
  )
}
