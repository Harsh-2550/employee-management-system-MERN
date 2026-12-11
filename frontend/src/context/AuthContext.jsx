import { createContext, useContext, useEffect, useState } from "react";
import { handleLogout, handleVerifyUser } from '../api/database';

const authContext = createContext(null);

export function useAuth() {
    return useContext(authContext);
}

export default function AuthContext({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    function logout(){
        handleLogout()
        .then((response) => {
            if (response.success) {
                setUser(null);
                localStorage.removeItem('token');
            }
        })
        .catch((error) => {
            console.log("logout Error: ", error)
        });
    };

    useEffect(() => {
        const token = localStorage.getItem('token');

        if (token) {
            handleVerifyUser()
            .then(data => {
                setUser(data.user);
            })
            .catch((error) => {
                setUser(null);
                setLoading(false);
            })
            .finally(() => {
                setLoading(false);
            })
        }
    }, []);

    return (
        <authContext.Provider
            value={{ user, setUser, loading, setLoading, logout }}
        >
            {children}
        </authContext.Provider>
    );
}
