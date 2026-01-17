import React from "react"
import NewTask from "./NewTask"
import CompletedTask from "./CompletedTask"
import AcceptTask from "./AcceptTask"
import FailedTask from "./FailedTask"
const TaskList = ({ data }) => {
    return (
        <div className='h-content mt-14 flex flex-col gap-8 flex-nowrap overflow-x-auto scrollbar-hide md:flex-row'>
            {data.tasks.map((elem, idx) => {
                if (elem.active) {
                    return <AcceptTask key={idx} index={idx} task={elem} data={data} />
                }
                if (elem.newTask) {
                    return <NewTask key={idx} index={idx} task={elem} data={data} />
                }
                if (elem.completed) {
                    return <CompletedTask key={idx} index={idx} task={elem} data={data} />
                }
                if (elem.failed) {
                    return <FailedTask key={idx} index={idx} task={elem} data={data} />
                }
            })}
        </div>
    )
}

export default TaskList