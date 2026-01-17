import React, { createContext, useEffect, useState } from "react"

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    
    const [userInfo, setUserInfo] = useState(JSON.parse(localStorage.getItem('loggedInUser')) || null)
    return (
        <div>
            <AuthContext.Provider value={[userInfo, setUserInfo]}>
                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider