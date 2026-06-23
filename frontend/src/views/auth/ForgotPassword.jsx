import { useState } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";
import apiInstance from "../../utils/axios";
import Swal from "sweetalert2";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleEmailSubmit = async () => {
        try {
            setIsLoading(true);
            await apiInstance.get(`user/password-reset/${email}/`).then(() => {
                setEmail("");
                Swal.fire({
                    icon: "success",
                    title: "Password reset email sent!",
                });
            });
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20">
                <div className="w-full max-w-md">
                    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
                        {/* Heading */}
                        <div className="mb-6">
                            <h1 className="text-2xl font-bold text-gray-900">Forgot password</h1>
                            <p className="text-sm text-gray-500 mt-1.5">
                                Let&rsquo;s help you get back into your account.
                            </p>
                        </div>

                        {/* Form */}
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email}
                                    placeholder="johndoe@gmail.com"
                                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition"
                                />
                            </div>

                            <button
                                onClick={handleEmailSubmit}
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
                                        Reset password
                                        <i className="bi bi-arrow-right" />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default ForgotPassword;