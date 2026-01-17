import { useContext, useEffect } from "react"
import { AuthContext } from '../../context/AuthProvider'
import axios from "axios"

const NewTask = (props) => {
    const [userInfo, setUserInfo] = useContext(AuthContext)
    const markAccept = async () => {
        props.data.tasks[props.index].completed = false
        props.data.tasks[props.index].active = true
        props.data.tasks[props.index].newTask = false
        props.data.tasks[props.index].failed = false
        props.data.taskSummary.active = props.data.taskSummary.active + 1
        props.data.taskSummary.newTask = props.data.taskSummary.newTask - 1
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: props.data }))
        const response = await axios.put(`http://localhost:3200/update`, props.data)
        setUserInfo(JSON.parse(localStorage.getItem('loggedInUser')))
    }

    return (
        <div className='h-85 w-80 p-6 rounded-lg shrink-0 bg-[#60a5fa]' >
            <div className='flex justify-between'>
                <h3 className="bg-red-500 h-7.5 w-content text-center py-0.5 px-1 rounded-md">{props.task.category}</h3>
                <h4 className="text-white font-bold text-md">{props.task.date}</h4>
            </div>
            <h2 className="mt-7 text-[26px] font-bold">{props.task.title}</h2>
            <p className="mt-3.5 text-md">{props.task.description}</p>
            <div className="flex justify-between mt-4">
                <button className='bg-yellow-500 py-1 px-2 text-[14px] font-semibold rounded-sm hover:bg-yellow-600 active:bg-yellow-500' onClick={markAccept}>Accept Task</button>
            </div>
        </div>
    )
}

export default NewTask