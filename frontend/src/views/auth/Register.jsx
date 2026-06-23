import React, { useState } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";
import { Link, useNavigate } from "react-router";

import { register } from "../../utils/auth";

function Register() {
    const [bioData, setBioData] = useState({ full_name: "", email: "", password: "", password2: "" });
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
            full_name: "",
            email: "",
            password: "",
            password2: "",
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const { error } = await register(bioData.full_name, bioData.email, bioData.password, bioData.password2);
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
                            <h1 className="text-2xl font-bold text-gray-900">Sign up</h1>
                            <p className="text-sm text-gray-500 mt-1.5">
                                Already have an account?{" "}
                                <Link to="/login/" className="text-blue-600 font-medium hover:underline">
                                    Sign in
                                </Link>
                            </p>
                        </div>

                        {/* Form */}
                        <form className="space-y-4" onSubmit={handleRegister} noValidate>
                            {/* Full name */}
                            <div>
                                <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Full name
                                </label>
                                <input
                                    type="text"
                                    id="full_name"
                                    name="full_name"
                                    required
                                    onChange={handleBioDataChange}
                                    value={bioData.full_name}
                                    placeholder="John Doe"
                                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition"
                                />
                            </div>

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

                            {/* Passwords — side by side from sm up */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                                <div>
                                    <label htmlFor="password2" className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Confirm password
                                    </label>
                                    <input
                                        type="password"
                                        id="password2"
                                        name="password2"
                                        required
                                        onChange={handleBioDataChange}
                                        value={bioData.password2}
                                        placeholder="••••••••••••"
                                        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition"
                                    />
                                </div>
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
                                        Sign up
                                        <i className="bi bi-person-plus" />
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

export default Register;