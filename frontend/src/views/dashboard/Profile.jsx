import React, { useState, useEffect } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";

import apiInstance from "../../utils/axios";
import useUserData from "../../plugin/useUserData";
import Toast from "../../plugin/Toast";

const inputClass =
    "w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition";

function Profile() {
    const [profileData, setProfileData] = useState({
        image: null,
        full_name: "",
        about: "",
        bio: "",
        facebook: "",
        twitter: "",
        country: "",
    });
    const userId = useUserData()?.user_id;

    const [imagePreview, setImagePreview] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchProfile = () => {
        apiInstance.get(`user/profile/${userId}/`).then((res) => {
            setProfileData(res.data);
        });
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleProfileChange = (event) => {
        setProfileData({
            ...profileData,
            [event.target.name]: event.target.value,
        });
    };

    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];
        setProfileData({
            ...profileData,
            [event.target.name]: selectedFile,
        });

        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result);
        };
        if (selectedFile) {
            reader.readAsDataURL(selectedFile);
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const res = await apiInstance.get(`user/profile/${userId}/`);

        const formData = new FormData();
        if (profileData.image && profileData.image !== res.data.image) {
            formData.append("image", profileData.image);
        }
        formData.append("full_name", profileData.full_name);
        formData.append("about", profileData.about);
        formData.append("facebook", profileData.facebook);
        formData.append("twitter", profileData.twitter);
        formData.append("country", profileData.country);

        try {
            await apiInstance.patch(`user/profile/${userId}/`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            Toast("success", "Profile updated successfully", "");
        } catch (error) {
            console.error("Error updating profile:", error);
            Toast("error", "An error occurred", "");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
                <form onSubmit={handleFormSubmit} className="bg-white border border-gray-200 rounded-xl">
                    {/* Header */}
                    <div className="px-5 sm:px-6 py-4 border-b border-gray-100">
                        <h3 className="text-sm font-semibold text-gray-800">Profile details</h3>
                        <p className="text-xs text-gray-500 mt-1">You have full control to manage your own account settings.</p>
                    </div>

                    <div className="p-5 sm:p-6 space-y-6">
                        {/* Avatar */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                            <img
                                src={imagePreview || profileData?.image}
                                alt="avatar"
                                className="w-20 h-20 rounded-full object-cover border border-gray-200 shrink-0"
                            />
                            <div className="flex-1">
                                <h4 className="text-sm font-semibold text-gray-800">Your avatar</h4>
                                <p className="text-xs text-gray-500 mt-0.5">PNG or JPG, no bigger than 800px wide and tall.</p>
                                <input type="file" name="image" onChange={handleFileChange} className={`${inputClass} mt-2.5`} />
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Personal details */}
                        <div>
                            <h4 className="text-sm font-semibold text-gray-800">Personal details</h4>
                            <p className="text-xs text-gray-500 mt-0.5 mb-4">Edit your personal information.</p>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name</label>
                                    <input
                                        type="text"
                                        placeholder="Full name"
                                        required
                                        onChange={handleProfileChange}
                                        name="full_name"
                                        value={profileData?.full_name || ""}
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">About me</label>
                                    <textarea
                                        onChange={handleProfileChange}
                                        name="about"
                                        value={profileData?.about || ""}
                                        rows={5}
                                        className={inputClass}
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Bio</label>
                                        <input
                                            type="text"
                                            placeholder="Bio"
                                            required
                                            value={profileData?.bio || ""}
                                            onChange={handleProfileChange}
                                            name="bio"
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Country</label>
                                        <input
                                            type="text"
                                            placeholder="Country"
                                            required
                                            value={profileData?.country || ""}
                                            onChange={handleProfileChange}
                                            name="country"
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Facebook</label>
                                        <input
                                            type="text"
                                            placeholder="Facebook profile URL"
                                            value={profileData?.facebook || ""}
                                            onChange={handleProfileChange}
                                            name="facebook"
                                            className={inputClass}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Twitter</label>
                                        <input
                                            type="text"
                                            placeholder="Twitter / X profile URL"
                                            value={profileData?.twitter || ""}
                                            onChange={handleProfileChange}
                                            name="twitter"
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex items-center justify-center gap-2 bg-blue-600 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-60 transition"
                                >
                                    {loading ? (
                                        <>Updating… <i className="bi bi-arrow-repeat animate-spin" /></>
                                    ) : (
                                        <>Update profile <i className="bi bi-check-circle" /></>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </main>

            <Footer />
        </div>
    );
}

export default Profile;