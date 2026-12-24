import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Register from './Pages/Register';
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';
import { AuthProvider } from './Context/AuthContext';
import ProtectedRoute from './Components/ProtectedRoute';
import Home from './Pages/Home';
import PublicRoute from './Components/PublicRoute';

function App() {

  return (
    <>
      <BrowserRouter>

        <AuthProvider>

          <Routes>
            {/* Public route */}
            <Route element={<PublicRoute />}>
              <Route path='/register' element={<Register />} />
              <Route path='/login' element={<Login />} />
              <Route path='/' element={<Home />} />
            </Route>

            {/* Protected route */}
            <Route element={<ProtectedRoute />}>
              <Route path='/dashboard' element={<Dashboard />} />
            </Route>
          </Routes>

        </AuthProvider>

      </BrowserRouter>


    </>
  )
}

export default App
