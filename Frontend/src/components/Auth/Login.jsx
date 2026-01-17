import React, { useState } from 'react'

function Login({ handleLogin }) {
    const [mail, setmail] = useState('')
    const [password, setpassword] = useState('')
    const SubmitHandler = (e) => {
        e.preventDefault()
        handleLogin(mail, password)
        setmail('')
        setpassword('')
    }
    return (
        <div className="flex h-screen w-screen items-center justify-center bg-black">
            <form
                className="flex flex-col items-center gap-8 rounded-[4%] border-2 border-emerald-600 p-18"
                onSubmit={(e) => {
                    SubmitHandler(e)
                }}
            >
                <input
                    type="email"
                    value={mail}
                    onChange={(e) => setmail(e.target.value)}
                    placeholder="Enter Email"
                    className="h-11.25 w-57.5 bg-white rounded-full border-2 border-emerald-600 pl-4.5 text-base font-medium text-[#111] focus:border-emerald-600 focus:outline-none"
                    required
                />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setpassword(e.target.value)}
                    placeholder="Enter Password"
                    className="h-11.25 w-57.5 bg-white rounded-full border-2 border-emerald-600 pl-4.5 text-base font-medium text-[#111] focus:border-emerald-600 focus:outline-none"
                    required
                />
                <button
                    type="submit"
                    className="h-11.25 w-52.5 rounded-full bg-emerald-600 text-base font-bold text-white active:scale-95 hover:bg-emerald-700"
                >
                    Log in
                </button>
            </form>
        </div>
        )
}
export default Login
