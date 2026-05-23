import React from 'react'
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("accessToken");

    return token ? children : children;
}

export default ProtectedRoute