import React from 'react'
import Header from '../others/Header.jsx'
import CreateTask from '../others/CreateTask.jsx'
import AllTasks from '../others/AllTasks.jsx'

const AdminDashboard = (props) => {
    return (
        <div className='bg-black p-10 text-white'>
            <Header changeUser={props.changeUser} data={props.data} />
            <CreateTask />
            <AllTasks empData={props.data.employees}/>
        </div>
    )
}

export default AdminDashboard