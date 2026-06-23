import React, { useState } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";
import { Link, useNavigate } from "react-router";

import { login } from "../../utils/auth";

function Login() {
    const [bioData, setBioData] = useState({ email: "", password: "" });
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleBioDataChange = (event) => {
        setBioData({
            ...bioData,
            [event.target.name]: event.target.value,
        });
    };

    const resetForm = () => {
        setBioData({
            email: "",
            password: "",
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const { error } = await login(bioData.email, bioData.password);
        if (error) {
            alert(JSON.stringify(error));
            resetForm();
        } else {
            navigate("/");
        }

        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20">
                <div className="w-full max-w-md">
                    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
                        {/* Heading */}
                        <div className="mb-6">
                            <h1 className="text-2xl font-bold text-gray-900">Sign in</h1>
                            <p className="text-sm text-gray-500 mt-1.5">
                                Don&rsquo;t have an account?{" "}
                                <Link to="/register/" className="text-blue-600 font-medium hover:underline">
                                    Sign up
                                </Link>
                            </p>
                        </div>

                        {/* Form */}
                        <form className="space-y-4" onSubmit={handleLogin} noValidate>
                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    onChange={handleBioDataChange}
                                    value={bioData.email}
                                    placeholder="johndoe@gmail.com"
                                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    required
                                    onChange={handleBioDataChange}
                                    value={bioData.password}
                                    placeholder="••••••••••••"
                                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition"
                                />
                            </div>

                            {/* Remember me + forgot */}
                            <div className="flex flex-wrap items-center justify-between gap-2 text-sm pt-1">
                                <label className="flex items-center gap-2 text-gray-600 cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500/30"
                                    />
                                    Remember me
                                </label>
                                <Link to="/forgot-password/" className="text-blue-600 font-medium hover:underline">
                                    Forgot your password?
                                </Link>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
                            >
                                {isLoading ? (
                                    <>
                                        Processing…
                                        <i className="bi bi-arrow-repeat animate-spin" />
                                    </>
                                ) : (
                                    <>
                                        Sign in
                                        <i className="bi bi-box-arrow-in-right" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Login;