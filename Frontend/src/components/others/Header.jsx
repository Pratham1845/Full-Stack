import React from 'react'

const Header = (props) => {
    const logOut = () => {
        localStorage.clear()
        props.changeUser('')
    }
    return (
        <div className="flex justify-between">
            <h1 className='text-3xl font-bold'>Hello, <br /> {props.data.data.firstName} 👋</h1>
            <button onClick={logOut} className='h-11 w-23 bg-red-500 text-white font-bold text-md text-center pb-0.5 hover:bg-red-700 active:bg-red-500'>Log Out</button>
        </div>
    )
}
export default Header