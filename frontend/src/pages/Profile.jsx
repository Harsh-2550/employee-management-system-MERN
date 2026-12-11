import React, { useEffect, useState } from "react";
import {
    FaUser,
    FaEnvelope,
    FaPhone,
    FaBriefcase,
    FaLock,
    FaCamera,
    FaSave,
    FaEye,
    FaEyeSlash
} from "react-icons/fa";
import { usetheme } from "../context/ThemeContext";
import { useAuth } from '../context/AuthContext';

export default function Profile() {
    const { isDark } = usetheme();
    const { user } = useAuth();

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        contactnumber: "",
        department: "",
        designation: ""
    });

    const [password, setPassword] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState({
        current: false,
        new: false,
        confirm: false
    });

    const handleProfileChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handlePasswordChange = (e) => {
        setPassword({
            ...password,
            [e.target.name]: e.target.value
        });
    };

    const togglePassword = (field) => {
        setShowPassword({
            ...showPassword,
            [field]: !showPassword[field]
        });
    };

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        console.log("Updated Profile:", profile);
        // Connect your update profile API here
    };

    const changePasswordApi = async (data) => {
        const response = await fetch('http://localhost:5000/api/user/change-password', {
            method: "PUT",
            credentials: 'include',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(data),
        });

        if (!response.success) {
            console.log(response.message);
        }

        console.log(response.message);
    }

    const handlePasswordSubmit = (e) => {
        e.preventDefault();

        if (password.newPassword !== password.confirmPassword) {
            return alert("New passwords do not match!");
        }

        if (password.newPassword.length < 8) {
            return alert("Password must contain at least 8 characters.");
        }

        console.log("Change Password Request");


        changePasswordApi({ oldPassword: password.currentPassword, newPassword: password.newPassword });
        // Connect your change password API here
    };

    const inputClass = `w-full px-4 py-3 rounded-xl border outline-none transition
    ${isDark
            ? "bg-gray-800 border-gray-700 text-white focus:border-blue-500"
            : "bg-gray-50 border-gray-200 text-gray-800 focus:border-blue-500"
        }`;

    const labelClass = `block text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"
        }`;

    const cardClass = `rounded-2xl border p-6 md:p-8 ${isDark
            ? "bg-gray-900 border-gray-800"
            : "bg-white border-gray-100 shadow-sm"
        }`;

    const textClass = isDark ? "text-white" : "text-gray-900";

    const mutedClass = isDark ? "text-gray-400" : "text-gray-500";

    const PasswordInput = ({ label, name, value }) => (
        <div>
            <label className={labelClass}>{label}</label>
            <div className="relative">
                <input
                    type={showPassword[name] ? "text" : "password"}
                    name={name}
                    value={value}
                    onChange={handlePasswordChange}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    className={`${inputClass} pr-12`}
                    required
                />
                <button
                    type="button"
                    onClick={() => togglePassword(name)}
                    className={`absolute right-4 top-1/2 -translate-y-1/2 ${mutedClass}`}
                >
                    {showPassword[name] ? <FaEyeSlash /> : <FaEye />}
                </button>
            </div>
        </div>
    );

    useEffect(() => {
        setProfile({ ...profile, name: user.name, email: user.email, department: user.department, designation: user.designation })
    }, []);

    return (
        <div className={`min-h-screen p-4 md:p-8 duration-300 ${isDark ? "bg-gray-950" : "bg-gray-50"
            }`}>

            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className={`text-2xl md:text-3xl font-bold ${textClass}`}>
                            My Profile
                        </h1>
                        <p className={`text-sm mt-2 ${mutedClass}`}>
                            Manage your personal information and account security.
                        </p>
                    </div>

                    {/* <button
                        onClick={() => setIsDark(!isDark)}
                        className={`px-4 py-2 rounded-xl border text-sm font-medium ${isDark
                                ? "border-gray-700 text-yellow-400"
                                : "border-gray-200 text-gray-700"
                            }`}
                    >
                        {isDark ? "☀ Light Mode" : "☾ Dark Mode"}
                    </button> */}
                </div>

                {/* Profile Information */}
                <div className={cardClass}>

                    <div className="flex items-center gap-4 mb-8">
                        <div className="relative">
                            <div className="w-20 h-20 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-3xl font-bold">
                                {profile.name.charAt(0)}
                            </div>
                            <button
                                type="button"
                                className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full"
                                title="Change profile picture"
                            >
                                <FaCamera size={12} />
                            </button>
                        </div>

                        <div>
                            <h2 className={`text-xl font-bold ${textClass}`}>
                                {profile.name}
                            </h2>
                            <p className={`text-sm mt-1 ${mutedClass}`}>
                                {profile.designation}
                            </p>
                            <span className="text-xs text-blue-500 font-medium">
                                Employee Account
                            </span>
                        </div>
                    </div>

                    <div className={`border-t mb-6 ${isDark ? "border-gray-800" : "border-gray-100"}`} />

                    <h2 className={`text-lg font-semibold mb-6 ${textClass}`}>
                        Personal Information
                    </h2>

                    <form onSubmit={handleProfileSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className={labelClass}>First Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={profile.name}
                                    onChange={handleProfileChange}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            {/* <div>
                                <label className={labelClass}>Last Name</label>
                                <input
                                    type="text"
                                    name="lastname"
                                    value={profile.lastname}
                                    onChange={handleProfileChange}
                                    className={inputClass}
                                    required
                                />
                            </div> */}

                            <div>
                                <label className={labelClass}>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={profile.email}
                                    onChange={handleProfileChange}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            {/* <div>
                                <label className={labelClass}>Contact Number</label>
                                <input
                                    type="tel"
                                    name="contactnumber"
                                    value={profile.contactnumber}
                                    onChange={handleProfileChange}
                                    className={inputClass}
                                    required
                                />
                            </div> */}

                            <div>
                                <label className={labelClass}>Department</label>
                                <input
                                    type="text"
                                    value={profile.department}
                                    className={`${inputClass} opacity-70 cursor-not-allowed`}
                                    disabled
                                />
                            </div>

                            <div>
                                <label className={labelClass}>Designation</label>
                                <input
                                    type="text"
                                    value={profile.designation}
                                    className={`${inputClass} opacity-70 cursor-not-allowed`}
                                    disabled
                                />
                            </div>

                        </div>

                        <div className="flex justify-end mt-7">
                            <button
                                type="submit"
                                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
                            >
                                <FaSave /> Save Changes
                            </button>
                        </div>
                    </form>
                </div>

                {/* Change Password */}
                <div className={`${cardClass} mt-7`}>

                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                            <FaLock size={18} />
                        </div>

                        <div>
                            <h2 className={`text-lg font-semibold ${textClass}`}>
                                Change Password
                            </h2>
                            <p className={`text-sm ${mutedClass}`}>
                                Update your password to keep your account secure.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handlePasswordSubmit} className="mt-7 space-y-5">

                        <PasswordInput
                            label="Current Password"
                            name="current"
                            value={password.currentPassword}
                        />

                        <PasswordInput
                            label="New Password"
                            name="new"
                            value={password.newPassword}
                        />

                        <PasswordInput
                            label="Confirm New Password"
                            name="confirm"
                            value={password.confirmPassword}
                        />

                        <div className={`rounded-xl p-4 text-sm ${isDark
                                ? "bg-gray-800 text-gray-400"
                                : "bg-blue-50 text-gray-600"
                            }`}>
                            <p className="font-semibold mb-2">Password Requirements</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Minimum 8 characters</li>
                                <li>Use uppercase and lowercase letters</li>
                                <li>Include at least one number</li>
                                <li>Use a special character for better security</li>
                            </ul>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
                            >
                                <FaLock /> Update Password
                            </button>
                        </div>

                    </form>
                </div>

            </div>
        </div>
    );
};