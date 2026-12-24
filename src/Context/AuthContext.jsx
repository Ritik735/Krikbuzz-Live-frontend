import { useState } from "react";
import api from "../api/axios";
import { createContext, useContext, useEffect } from "react";


const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await api.get("/auth/profile");
                setUser(response.data.user)
            } catch (error) {
                console.log("error from checkAuth: ", error.response);
                setUser(null)
            } finally {
                setLoading(false)
            }
        }
        checkAuth()
    }, [])

    const login = async (credentials) => {
        const response = await api.post("/auth/login", credentials);
        setUser(response.data.user)
        console.log("response from login: ", response);
    }

    const register = async (userData) => {
        const response = await api.post("/auth/register", userData);
        setUser(response.data.user)
        console.log("response from register", response);
    }

    const logout = async () => {
        const response = await api.post("/auth/logout");
        setUser(null)
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    return useContext(AuthContext)
}