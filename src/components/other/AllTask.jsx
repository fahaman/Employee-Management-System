import { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
    const [userData] = useContext(AuthContext)
    const [searchTerm, setSearchTerm] = useState('')

    const filteredEmployees = userData ? userData.filter(emp => 
        emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase())
    ) : []

    return (
        <div className='bg-[#393E46]/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#948979]/30 shadow-md'>
            <div className='flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#948979]/30'>
                <div>
                    <h2 className='text-xl sm:text-2xl font-extrabold text-[#DFD0B8]'>Team Performance Overview</h2>
                    <p className='text-xs sm:text-sm text-[#DFD0B8]/75 font-medium'>Monitor real-time task status across all employees</p>
                </div>
                
                <div className='relative w-full sm:w-64'>
                    <input 
                        type="text" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search employee..." 
                        className="w-full text-xs sm:text-sm py-2 px-3.5 pl-9 rounded-xl outline-none bg-[#222831]/80 border border-[#948979]/40 text-[#DFD0B8] placeholder:text-[#948979]/60 focus:border-[#DFD0B8] font-semibold shadow-sm"
                    />
                    <svg className="w-4 h-4 absolute left-3 top-3 text-[#948979]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>

            {/* Desktop Table Header */}
            <div className='hidden md:grid grid-cols-5 bg-[#222831] py-3.5 px-5 text-xs font-extrabold text-[#DFD0B8] uppercase tracking-wider rounded-xl mb-3 border border-[#948979]/40 shadow-sm'>
                <div className='col-span-1'>Employee Name</div>
                <div className='text-center'>New Tasks</div>
                <div className='text-center'>Active Tasks</div>
                <div className='text-center'>Completed</div>
                <div className='text-center'>Failed</div>
            </div>

            {/* Employee List */}
            <div className='flex flex-col gap-3 max-h-[350px] overflow-y-auto pr-1'>
                {filteredEmployees.length > 0 ? (
                    filteredEmployees.map((elem, idx) => (
                        <div key={idx} className='bg-[#222831]/65 hover:bg-[#222831] border border-[#948979]/30 p-4 md:py-3.5 md:px-5 rounded-xl transition-all duration-150 flex flex-col md:grid md:grid-cols-5 items-start md:items-center gap-2 md:gap-0 shadow-sm'>
                            {/* Employee Name */}
                            <div className='flex items-center gap-3 col-span-1'>
                                <div className='w-9 h-9 rounded-full bg-[#DFD0B8] border border-[#948979]/40 flex items-center justify-center text-[#222831] text-xs font-black shadow-sm'>
                                    {elem.firstName.charAt(0)}
                                </div>
                                <div>
                                    <h3 className='text-sm font-extrabold text-[#DFD0B8]'>{elem.firstName}</h3>
                                    <p className='text-xs text-[#948979] font-semibold truncate max-w-[120px]'>{elem.email}</p>
                                </div>
                            </div>

                            {/* Mobile Grid or Desktop Columns */}
                            <div className='w-full grid grid-cols-4 md:contents gap-2 mt-2 md:mt-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#948979]/30 text-center'>
                                <div>
                                    <span className='md:hidden block text-[10px] text-[#948979] uppercase font-bold'>New</span>
                                    <span className='inline-block text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#DFD0B8] text-[#222831] border border-[#948979]/40 shadow-sm'>
                                        {elem.taskCounts.newTask}
                                    </span>
                                </div>
                                <div>
                                    <span className='md:hidden block text-[10px] text-[#948979] uppercase font-bold'>Active</span>
                                    <span className='inline-block text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#948979] text-[#222831] border border-[#DFD0B8]/30 shadow-sm'>
                                        {elem.taskCounts.active}
                                    </span>
                                </div>
                                <div>
                                    <span className='md:hidden block text-[10px] text-[#948979] uppercase font-bold'>Done</span>
                                    <span className='inline-block text-xs font-extrabold px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm'>
                                        {elem.taskCounts.completed}
                                    </span>
                                </div>
                                <div>
                                    <span className='md:hidden block text-[10px] text-[#948979] uppercase font-bold'>Failed</span>
                                    <span className='inline-block text-xs font-extrabold px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30 shadow-sm'>
                                        {elem.taskCounts.failed}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className='text-center py-8 text-[#DFD0B8]/70 font-semibold text-sm'>
                        No employees found matching &quot;{searchTerm}&quot;.
                    </div>
                )}
            </div>
        </div>
    )


}

export default AllTask