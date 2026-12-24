import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
const ProtectedRoute = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <h1 className='text-4xl font-extrabold font-serif text-blue-500'>
                Authenticating User...
            </h1>
        )
    }

    return user ? <Outlet /> : <Navigate to="/login" replace />

}

export default ProtectedRoute;
