import React, { useState, useEffect } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";

import apiInstance from "../../utils/axios";
import useUserData from "../../plugin/useUserData";
import Toast from "../../plugin/Toast";

function NOTI_ICON(type) {
    if (type === "Like") return { icon: "bi-hand-thumbs-up-fill", color: "text-blue-600 bg-blue-50" };
    if (type === "Comment") return { icon: "bi-chat-left-quote-fill", color: "text-green-600 bg-green-50" };
    if (type === "Bookmark") return { icon: "bi-bookmark-fill", color: "text-red-600 bg-red-50" };
    return { icon: "bi-bell-fill", color: "text-gray-600 bg-gray-50" };
}

function NOTI_TEXT(n) {
    const title = n.post?.title?.slice(0, 30) + "...";
    if (n.type === "Like") return <>Someone liked your post <b>{title}</b></>;
    if (n.type === "Comment") return <>You have a new comment on <b>{title}</b></>;
    if (n.type === "Bookmark") return <>Someone bookmarked your post <b>{title}</b></>;
    return null;
}

function Notifications() {
    const [noti, setNoti] = useState([]);
    const userId = useUserData()?.user_id;

    const fetchNoti = async () => {
        const response = await apiInstance.get(`author/dashboard/noti-list/${userId}/`);
        setNoti(response.data);
    };

    useEffect(() => {
        fetchNoti();
    }, []);

    const handleMarkNotiAsSeen = async (notiId) => {
        await apiInstance.post("author/dashboard/noti-mark-seen/", { noti_id: notiId });
        Toast("success", "Notification seen", "");
        fetchNoti();
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
                <div className="bg-white border border-gray-200 rounded-xl">
                    <div className="px-5 sm:px-6 py-4 border-b border-gray-100">
                        <h3 className="text-sm font-semibold text-gray-800">Notifications</h3>
                        <p className="text-xs text-gray-500 mt-1">Manage all your notifications from here.</p>
                    </div>

                    <div className="p-5 sm:p-6 space-y-3">
                        {noti?.map((n, index) => {
                            const { icon, color } = NOTI_ICON(n.type);
                            return (
                                <div key={n.id || index} className="flex gap-3.5 bg-gray-50 border border-gray-200 rounded-xl p-4">
                                    <div className={`w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-lg ${color}`}>
                                        <i className={`bi ${icon}`} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h4 className="text-sm font-semibold text-gray-800">{n.type}</h4>
                                        <p className="text-sm text-gray-600 mt-0.5">{NOTI_TEXT(n)}</p>
                                        <div className="flex items-center gap-3 mt-2.5">
                                            <span className="text-xs text-gray-400">5 min ago</span>
                                            <button
                                                onClick={() => handleMarkNotiAsSeen(n.id)}
                                                className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border border-gray-300 text-gray-600 hover:bg-white transition"
                                            >
                                                <i className="bi bi-check-circle" /> Mark seen
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {noti?.length === 0 && (
                            <p className="text-center text-sm text-gray-400 py-8">No notifications yet.</p>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Notifications;