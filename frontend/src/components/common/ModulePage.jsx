function ModulePage({ title, description }) {
  return (
    <div className="min-h-[70vh]">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-[#788179]">
          {description}
        </p>
      </div>

      <div className="rounded-2xl border border-[#E4EDE6] bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-[#171A18]">
          {title} workspace
        </h2>
        <p className="mt-2 text-sm text-[#788179]">
          This module is ready for feature development.
        </p>
        <span className="mt-5 inline-block rounded-full border border-[#CDEBD9] bg-[#EAF8F0] px-4 py-2 text-xs font-semibold text-[#00A94F]">
          Development in progress
        </span>
      </div>
    </div>
  );
}

export default ModulePage;
