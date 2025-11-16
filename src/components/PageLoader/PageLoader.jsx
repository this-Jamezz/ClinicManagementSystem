function PageLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-4 border-sky-500/30" />
          <div className="absolute inset-0 rounded-full border-4 border-t-sky-400 border-r-transparent border-b-transparent border-l-transparent animate-spin" />

          <div className="absolute inset-4 rounded-full bg-sky-400/90 animate-pulse" />
        </div>
        <p className="text-sm md:text-base font-medium tracking-wide text-sky-50">
          Getting ready Please Wait
        </p>
        <div className="h-1.5 w-40 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-1/2 animate-ping bg-linear-to-r from-sky-400 via-cyan-300 to-emerald-300" />
        </div>
      </div>
    </div>
  );
}

export default PageLoader;
