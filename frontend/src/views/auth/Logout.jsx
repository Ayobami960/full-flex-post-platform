import React, { useEffect } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";
import { Link } from "react-router";
import { logout } from "../../utils/auth";

function Logout() {
    useEffect(() => {
        logout();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20">
                <div className="w-full max-w-md">
                    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8 text-center">
                        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-blue-50 flex items-center justify-center">
                            <i className="bi bi-box-arrow-right text-2xl text-blue-600" />
                        </div>

                        <h1 className="text-2xl font-bold text-gray-900 mb-1.5">You&rsquo;ve been logged out</h1>
                        <p className="text-sm text-gray-500 mb-6">
                            Thanks for visiting our website — come back anytime!
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <Link
                                to="/login/"
                                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition"
                            >
                                Login <i className="bi bi-box-arrow-in-right" />
                            </Link>
                            <Link
                                to="/register/"
                                className="flex-1 flex items-center justify-center gap-2 border border-blue-500 text-blue-600 text-sm font-medium py-2.5 rounded-lg hover:bg-blue-600 hover:text-white transition"
                            >
                                Register <i className="bi bi-person-plus" />
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Logout;