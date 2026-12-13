import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles, children }) => {
    const location = useLocation();

    const storedUser = localStorage.getItem("rescueSupplyUser");

    if (!storedUser) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    const user = JSON.parse(storedUser);

    if (!allowedRoles.includes(user.role)) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    return children;
};

export default ProtectedRoute;