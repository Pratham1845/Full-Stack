import React from "react"

const CompletedTask = (props) => {
    return (
        <div className='h-85 w-80 p-6 rounded-lg shrink-0 bg-[#4ade80]'>
            <div className='flex justify-between'>
                <h3 className="bg-red-500 h-7.5 w-content text-center py-0.5 px-1 rounded-md">{props.task.category}</h3>
                <h4 className="text-white font-bold text-md">{props.task.date}</h4>
            </div>
            <h2 className="mt-7 text-[26px] font-bold">{props.task.title}</h2>
            <p className="mt-3.5 text-md">{props.task.description}</p>
            <div className="flex justify-between mt-4">
                <button className=" w-full bg-green-600 py-1 text-[14px] font-semibold rounded-sm">Completed</button>
            </div>
        </div>
    )
}

export default CompletedTask