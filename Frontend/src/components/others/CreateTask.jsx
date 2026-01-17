import React, { useEffect, useState,useContext } from "react"
import { AuthContext } from '../../context/AuthProvider'
import axios from "axios"

const CreateTask = () => {
    const [taskTitle, setTaskTitle] = useState('')
    const [category, setCategory] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [userInfo, setUserInfo] = useContext(AuthContext)

    const submitHandler =async (e) => {
        e.preventDefault()

        const task = { title: taskTitle, category: category, description: taskDescription, date: taskDate, active: false, newTask: true, completed: false, failed: false }
        const response=await axios.post('http://localhost:3200/createTask',{assignTo,task})
        localStorage.setItem('loggedInUser', JSON.stringify(response.data))
        setUserInfo(response.data)
        setTaskTitle('')
        setCategory('')
        setTaskDescription('')
        setTaskDate('')
        setAssignTo('')
    }
    return (
        <form onSubmit={(e) => {
            submitHandler(e)
        }}>
            <div className='flex bg-[#1c1c1c] justify-between p-4 mt-4 rounded-lg '>
                <div className='flex flex-col gap-2 shrink w-1/2'>
                    <div>
                        <h3 className="text-[#d1d5db] font-semibold text-lg">Task Title</h3>
                        <input value={taskTitle} onChange={(e) => {
                            setTaskTitle(e.target.value)
                        }} type='text' placeholder='Make a UI design' id='title' className="bg-[#1c1c1c] text-[#d1d5db] text-4 px-2 mt-1.5 border border-[#d1d5db] rounded-md h-8 w-3/4" required />
                    </div>
                    <div>
                        <h3 className="text-[#d1d5db] font-semibold text-lg ">Date</h3>
                        <input value={taskDate} onChange={(e) => {
                            setTaskDate(e.target.value)
                        }} type='date' placeholder='DD/MM/YYYY' id='date' className="bg-[#1c1c1c] text-[#d1d5db] text-4 px-2 mt-1.5 border border-[#d1d5db] rounded-md h-8 w-3/4 [&::-webkit-calendar-picker-indicator]:filter-[brightness(0)_saturate(100%)_invert(.82)_sepia(.14)_saturate(2.89)_hue-rotate(175deg)_brightness(.94)_contrast(.87)] [&::-webkit-calendar-picker-indicator]:cursor-pointer" required />
                    </div>
                    <div>
                        <h3 className="text-[#d1d5db] font-semibold text-lg">Assign To</h3>
                        <input value={assignTo} onChange={(e) => {
                            setAssignTo(e.target.value)
                        }} type='text' placeholder='Employee Name' id='empName' className="bg-[#1c1c1c] text-[#d1d5db] text-4 px-2 mt-1.5 border border-[#d1d5db] rounded-md h-8 w-3/4" required />
                    </div>
                    <div >
                        <h3 className="text-[#d1d5db] font-semibold text-lg">Category</h3>
                        <input value={category} onChange={(e) => {
                            setCategory(e.target.value)
                        }} type='text' placeholder='Design, Development, etc...' id='category' className="bg-[#1c1c1c] text-[#d1d5db] text-4 px-2 mt-1.5 border border-[#d1d5db] rounded-md h-8 w-3/4" required />
                    </div>
                </div>
                <div className='flex flex-col shrink gap-2 w-1/3'>
                    <div className="h-fit">
                        <h3 className="text-[#d1d5db] font-semibold text-lg">Description</h3>
                        <textarea value={taskDescription} onChange={(e) => {
                            setTaskDescription(e.target.value)
                        }} name='' id='description' cols='30' rows='8' className="bg-[#1c1c1c] text-[#d1d5db] text-4 px-2 mt-1.5 border border-[#d1d5db] rounded-md w-full mb-0" required />
                    </div>
                    <button className="w-full bg-emerald-500 text-md h-12 font-bold rounded-md hover:bg-emerald-600 active:scale-95 active:bg-emerald-500">Create Task</button>
                </div>

            </div>
        </form>
    )
}

export default CreateTask