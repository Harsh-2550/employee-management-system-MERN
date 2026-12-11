import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

export default function RoleBasedRoute({ requiredRole }) {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="text-center">Loading...</div>
    }

    if (!user || requiredRole !== user.role) {
        return <Navigate to="/unathorized" replace />
    }
    return <Outlet />
}