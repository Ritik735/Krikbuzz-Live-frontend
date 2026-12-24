import React from 'react'
import api from '../api/axios';
const Home = () => {

    const serverHealthCheck = async () => {
        try {
            const response = await api.get("/health");
            console.log("server health response: ", response);

        } catch (error) {
            console.log("Error from server health checkup: ", error);
        }
    }

    serverHealthCheck()
    return (
        <div>
            Home
        </div>
    )
}

export default Home
