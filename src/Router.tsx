import { Navigate, Route, Routes } from 'react-router-dom'
import App from './App'
import Register from './pages/Registers'
import React from 'react'

function Router() {
    return (
        <Routes>
            <Route path="/" element={<App />} />
            <Route
                path="/register"
                element={
                    <Register />
                }
            />
            <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
    )
}

export default Router