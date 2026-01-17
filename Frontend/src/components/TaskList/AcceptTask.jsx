import React, { useContext, useEffect, useState } from "react"
import { AuthContext } from '../../context/AuthProvider'
import axios from "axios"

const AcceptTask = (props) => {
    const [userInfo, setUserInfo] = useContext(AuthContext)
    const markComplete = async () => {
        props.data.tasks[props.index].completed = true
        props.data.tasks[props.index].active = false
        props.data.tasks[props.index].newTask = false
        props.data.tasks[props.index].failed = false
        props.data.taskSummary.completed = props.data.taskSummary.completed + 1
        props.data.taskSummary.active = props.data.taskSummary.active - 1
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: props.data }))
        const response = await axios.put(`http://localhost:3200/update`, props.data)
        setUserInfo(JSON.parse(localStorage.getItem('loggedInUser')))
    }

    const markFailed = async () => {
        props.data.tasks[props.index].completed = false
        props.data.tasks[props.index].active = false
        props.data.tasks[props.index].newTask = false
        props.data.tasks[props.index].failed = true
        props.data.taskSummary.failed = props.data.taskSummary.failed + 1
        props.data.taskSummary.active = props.data.taskSummary.active - 1
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: props.data }))
        const response = await axios.put(`http://localhost:3200/update`, props.data)
        setUserInfo(JSON.parse(localStorage.getItem('loggedInUser')))
    }

    return (
        <div className='h-85 w-80 p-6 rounded-lg shrink-0 bg-[#facc15]' >
            <div className='flex justify-between'>
                <h3 className="bg-red-500 h-7.5 w-content text-center py-0.5 px-1 rounded-md">{props.task.category}</h3>
                <h4 className="text-white font-bold text-md">{props.task.date}</h4>
            </div>
            <h2 className="mt-7 text-[26px] font-bold">{props.task.title}</h2>
            <p className="mt-3.5 text-md">{props.task.description}</p>
            <div className="flex justify-between mt-4">
                <button className='bg-green-500 py-1 px-2 text-[14px] font-semibold rounded-sm hover:bg-green-600 active:bg-green-500' onClick={markComplete}>Mark as complete</button>
                <button className="bg-red-500 py-1 px-2 text-[14px] font-semibold rounded-sm hover:bg-red-700 active:bg-red-500" onClick={markFailed}>Mark as failed</button>
            </div>
        </div>
    )
}

export default AcceptTask