import React from 'react'

const TaskStatus = ({ data }) => {
    
    return (
        <div className="flex h-fit w-full gap-5 mt-11 flex-wrap md:flex-nowrap">
            <div className="h-fit w-fit text-2xl font-semibold bg-blue-400 rounded-lg pt-5 pb-6 px-10 md:w-1/4">
                <h1 className='text-2xl md:text-4xl'>{data.taskSummary.newTask}</h1>
                <h2 className='text-xl md:text-2xl'>New Task</h2>
            </div>
            <div className="h-fit w-fit text-2xl font-semibold bg-green-400 rounded-lg pt-5 pb-6 px-10 md:w-1/4">
                <h1 className='text-2xl md:text-4xl'>{data.taskSummary.completed}</h1>
                <h2 className='text-xl md:text-2xl'>Completed Task</h2>
            </div>
            <div className="h-fit w-fit text-2xl font-semibold bg-yellow-400 rounded-lg pt-5 pb-6 px-10 md:w-1/4">
                <h1 className='text-2xl md:text-4xl'>{data.taskSummary.active}</h1>
                <h2 className='text-xl md:text-2xl'>Accepted Task</h2>
            </div>
            <div className="h-fit w-fit text-2xl font-semibold bg-red-400 rounded-lg pt-5 pb-6 px-10 md:w-1/4">
                <h1 className='text-2xl md:text-4xl'>{data.taskSummary.failed}</h1>
                <h2 className='text-xl md:text-2xl'>Failed Task</h2>
            </div>
        </div>
    )
}

export default TaskStatus
