
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {

    const location = useLocation();

    // Get logged-in user token
    const token = localStorage.getItem("token");

    // Get logged-in user details
    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    // Check authentication
    if (!token || !user) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    // Check user role
    if (
        allowedRoles &&
        !allowedRoles.includes(user.role)
    ) {
        return <Navigate to="/" replace />;
    }

    // Display protected page
    return children ? children : <Outlet />;
};

export default ProtectedRoute;
