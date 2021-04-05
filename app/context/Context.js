import React, { createContext, useState } from "react"

export const Context = createContext()

export function AppContext({ children }) {

    const app = useState({
        loggedIn: false,
        authorize: false
    })

    return (
        <Context.Provider value={app}>
            {children}
        </Context.Provider>
    )
}