export default function DashboardLoading() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center px-4">
      <div className="flex flex-col items-center justify-center">

        {/* Loader */}
        <div className="relative flex h-14 w-14 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-slate-200" />

          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#3956BC]" />

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3956BC]/10">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3956BC]" />
          </div>
        </div>

        {/* Text */}
        <p className="mt-4 text-sm font-semibold text-slate-700">
          Loading your workspace
        </p>

        <p className="mt-1 text-xs font-medium text-slate-400">
          Preparing your BrandSync tools...
        </p>
      </div>
    </div>
  );
}