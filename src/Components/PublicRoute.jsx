import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

const PublicRoute = () => {
    const { user, loading } = useAuth();

    if(loading) {
        return <div>Checking Authentication...</div>
    }

    return user ? <Navigate to="/dashboard" replace/> : <Outlet/>

}

export default PublicRoute
