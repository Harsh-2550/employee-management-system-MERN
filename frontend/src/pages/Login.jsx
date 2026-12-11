import { useEffect, useState } from "react";
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { handleLogin } from "../api/database";


export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const { user, setUser, setLoading } = useAuth();
    const navigate = useNavigate();
    const [isEye, setIsEye] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        handleLogin({ email, password })
            .then(data => {

                if (!data.success) {
                    setError(data.message);
                    return;
                }

                setUser(data.user);
                setLoading(false);

                localStorage.setItem('token', data.token);

                if (data.user.role === "admin") {
                    navigate('/admin');
                } else {
                    navigate('/employee');
                }

            })
            .catch((error) => {
                console.log("Error: ", error);
            });

        setEmail("");
        setPassword("");
    }

    function isAlreadyLogin() {
        console.log(user);
        if (!user) return;
        if (user.role === "admin") {
            navigate('/admin');
        } else {
            navigate('/employee');
        }
    }

    useEffect(() => {
        isAlreadyLogin();
    }, [user])

    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-500 to-gray-100 px-4">
                <div className="w-full max-w-md bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-8">
                    {/* Title */}
                    <h1 className="text-2xl font-semibold text-center text-gray-800 mb-1">
                        Employee Management System
                    </h1>
                    <p className="text-center text-gray-500 mb-6">
                        Sign in to your account
                    </p>

                    {error && (
                        <p className="mb-4 text-sm text-red-600 text-center">{error}</p>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                placeholder="Enter email"
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="relative">
                            <label className="block text-sm text-gray-600 mb-1">Password</label>
                            <input
                                type={isEye ? "text" : "password"}
                                placeholder="Enter password"
                                value={password}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            {
                                isEye ? <IoEyeOff className="absolute bottom-4 right-2 cursor-pointer" onClick={() => setIsEye(!isEye)} /> :
                                    <IoEye className="absolute bottom-4 right-2 cursor-pointer" onClick={() => setIsEye(!isEye)} />
                            }
                        </div>

                        {/* Options */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-gray-600">
                                <input type="checkbox" />
                                Remember me
                            </label>
                            <a href="#" className="text-teal-600 hover:underline">
                                Forgot password?
                            </a>
                        </div>

                        {/* Button */}  
                        <button
                            type="submit"
                            className="w-full py-2.5 rounded-lg bg-blue-600 text-white font-medium
                       hover:bg-blue-700 transition"
                        >
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}