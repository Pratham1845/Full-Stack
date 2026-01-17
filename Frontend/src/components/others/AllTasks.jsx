import React from "react"

const AllTasks = (props) => {
    const employees = props.empData
    
    return (
        <div className='bg-[#1c1c1c] p-5 mt-5 rounded-md'>
            <div className= 'bg-red-400 flex justify-between py-2 px-4 mb-2 rounded-md  font-semibold'>
                <h1 className="w-1/5 text-[17px]">Employee Name</h1>
                <h1 className="w-1/5 text-[17px]">New Task</h1>
                <h1 className="w-1/5 text-[17px]">Active Task</h1>
                <h1 className="w-1/5 text-[17px]">Completed</h1>
                <h1 className="w-1/5 text-[17px]">Failed</h1>
            </div>
            {employees.length === 0 ? (
                <div className="flex justify-between border border-emerald-500 rounded-md mb-2 px-4 py-2">
                    <h3>Loading employees...</h3>
                </div>
            ) : (
                employees.map((elem, idx) => {
                    return (
                        <div className="flex justify-between border border-emerald-500 rounded-md mb-2 px-4 py-2" key={idx}>
                            <h3 className="w-1/5 text-[17px] font-normal">{elem.firstName}</h3>
                            <h3 className="w-1/5 text-[17px] text-[#60a5fa]">{elem.taskSummary.newTask}</h3>
                            <h3 className="w-1/5 text-[17px] text-[#f5fa60ff]">{elem.taskSummary.active}</h3>
                            <h3 className="w-1/5 text-[17px]">{elem.taskSummary.completed}</h3>
                            <h3 className="w-1/5 text-[17px] text-[#fa6060ff]" >{elem.taskSummary.failed}</h3>
                        </div>
                    )
                })
            )}
        </div>
    )
}

export default AllTasks
