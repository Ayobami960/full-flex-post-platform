import React, { useState, useEffect } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";

import apiInstance from "../../utils/axios";
import moment from "moment";
import Toast from "../../plugin/Toast";

function Comments() {
    const [comments, setComments] = useState([]);
    const [replyDrafts, setReplyDrafts] = useState({});
    const [openReplyId, setOpenReplyId] = useState(null);

    const fetchComment = async () => {
        const response = await apiInstance.get(`author/dashboard/comment-list/`);
        setComments(response.data);
    };

    useEffect(() => {
        fetchComment();
    }, []);

    const handleSubmitReply = async (commentId) => {
        try {
            await apiInstance.post(`author/dashboard/reply-comment/`, {
                comment_id: commentId,
                reply: replyDrafts[commentId] || "",
            });
            fetchComment();
            Toast("success", "Reply sent.", "");
            setReplyDrafts({ ...replyDrafts, [commentId]: "" });
            setOpenReplyId(null);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
                <div className="bg-white border border-gray-200 rounded-xl">
                    <div className="px-5 sm:px-6 py-4 border-b border-gray-100">
                        <h3 className="text-sm font-semibold text-gray-800">Comments</h3>
                        <p className="text-xs text-gray-500 mt-1">You have full control to manage your own comments.</p>
                    </div>

                    <div className="p-5 sm:p-6 space-y-4">
                        {comments?.map((c, index) => (
                            <div key={c.id || index} className="bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-5">
                                <div className="flex gap-3.5">
                                    <img
                                        src="https://as1.ftcdn.net/v2/jpg/03/53/11/00/1000_F_353110097_nbpmfn9iHlxef4EDIhXB1tdTD0lcWhG9.jpg"
                                        alt={c.name}
                                        className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-baseline gap-x-2">
                                            <h4 className="text-sm font-semibold text-gray-800">{c.name}</h4>
                                            <span className="text-xs text-gray-400">{moment(c.date).format("DD MMM, YYYY")}</span>
                                        </div>

                                        <p className="text-sm text-gray-700 mt-2">
                                            <span className="font-medium text-gray-500 mr-1.5">Comment <i className="bi bi-arrow-right text-xs mx-0.5" /></span>
                                            {c.comment}
                                        </p>

                                        <p className="text-sm mt-2">
                                            <span className="font-medium text-gray-500 mr-1.5">Response <i className="bi bi-arrow-right text-xs mx-0.5" /></span>
                                            {c.reply ? (
                                                <span className="text-gray-700">{c.reply}</span>
                                            ) : (
                                                <span className="text-red-500">No reply</span>
                                            )}
                                        </p>

                                        <button
                                            onClick={() => setOpenReplyId(openReplyId === c.id ? null : c.id)}
                                            className="mt-3 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-white transition"
                                        >
                                            {openReplyId === c.id ? "Cancel" : "Send response"}
                                        </button>

                                        {openReplyId === c.id && (
                                            <div className="mt-3 bg-white border border-gray-200 rounded-lg p-4">
                                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Write response</label>
                                                <textarea
                                                    onChange={(e) => setReplyDrafts({ ...replyDrafts, [c.id]: e.target.value })}
                                                    value={replyDrafts[c.id] || ""}
                                                    rows={4}
                                                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition"
                                                />
                                                <button
                                                    onClick={() => handleSubmitReply(c.id)}
                                                    className="mt-3 flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                                                >
                                                    Send response <i className="bi bi-send" />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {comments?.length === 0 && (
                            <p className="text-center text-sm text-gray-400 py-8">No comments yet.</p>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Comments;