const TaskListNumbers = ({ data }) => {
  const counts = data?.taskCounts || { newTask: 0, completed: 0, active: 0, failed: 0 }

  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8'>
      {/* New Task Card */}
      <div className='bg-[#393E46]/90 backdrop-blur-md border border-[#948979]/30 p-5 sm:p-6 rounded-2xl shadow-md relative overflow-hidden group hover:border-[#DFD0B8]/60 transition-all duration-200'>
        <div className='absolute -right-4 -bottom-4 w-20 h-20 bg-[#DFD0B8]/10 rounded-full group-hover:scale-125 transition-transform duration-300'></div>
        <div className='flex items-center justify-between mb-2'>
          <span className='text-xs font-bold tracking-wider text-[#DFD0B8]/75 uppercase'>New Tasks</span>
          <span className='p-2 rounded-xl bg-[#DFD0B8] text-[#222831] border border-[#948979]/40'>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </span>
        </div>
        <h2 className='text-3xl sm:text-4xl font-extrabold text-[#DFD0B8]'>{counts.newTask}</h2>
      </div>

      {/* Active Task Card */}
      <div className='bg-[#393E46]/90 backdrop-blur-md border border-[#948979]/30 p-5 sm:p-6 rounded-2xl shadow-md relative overflow-hidden group hover:border-[#948979] transition-all duration-200'>
        <div className='absolute -right-4 -bottom-4 w-20 h-20 bg-[#948979]/20 rounded-full group-hover:scale-125 transition-transform duration-300'></div>
        <div className='flex items-center justify-between mb-2'>
          <span className='text-xs font-bold tracking-wider text-[#DFD0B8]/75 uppercase'>Active Tasks</span>
          <span className='p-2 rounded-xl bg-[#948979] text-[#222831] border border-[#DFD0B8]/30'>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </span>
        </div>
        <h2 className='text-3xl sm:text-4xl font-extrabold text-[#DFD0B8]'>{counts.active}</h2>
      </div>

      {/* Completed Task Card */}
      <div className='bg-[#393E46]/90 backdrop-blur-md border border-emerald-500/30 p-5 sm:p-6 rounded-2xl shadow-md relative overflow-hidden group hover:border-emerald-400/60 transition-all duration-200'>
        <div className='absolute -right-4 -bottom-4 w-20 h-20 bg-emerald-500/10 rounded-full group-hover:scale-125 transition-transform duration-300'></div>
        <div className='flex items-center justify-between mb-2'>
          <span className='text-xs font-bold tracking-wider text-emerald-300 uppercase'>Completed</span>
          <span className='p-2 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </span>
        </div>
        <h2 className='text-3xl sm:text-4xl font-extrabold text-[#DFD0B8]'>{counts.completed}</h2>
      </div>

      {/* Failed Task Card */}
      <div className='bg-[#393E46]/90 backdrop-blur-md border border-rose-500/30 p-5 sm:p-6 rounded-2xl shadow-md relative overflow-hidden group hover:border-rose-400/60 transition-all duration-200'>
        <div className='absolute -right-4 -bottom-4 w-20 h-20 bg-rose-500/10 rounded-full group-hover:scale-125 transition-transform duration-300'></div>
        <div className='flex items-center justify-between mb-2'>
          <span className='text-xs font-bold tracking-wider text-rose-300 uppercase'>Failed</span>
          <span className='p-2 rounded-xl bg-rose-500/15 text-rose-300 border border-rose-500/30'>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </span>
        </div>
        <h2 className='text-3xl sm:text-4xl font-extrabold text-[#DFD0B8]'>{counts.failed}</h2>
      </div>
    </div>


  )
}

export default TaskListNumbers