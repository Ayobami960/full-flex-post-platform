import { useState, useEffect } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";
import { Link } from "react-router";

import apiInstance from "../../utils/axios";
import useUserData from "../../plugin/useUserData";
import moment from "moment";
import Toast from "../../plugin/Toast";

import { BsBookmark, BsEyedropper, BsGrid1X2Fill, BsHeart, BsPencilSquare, BsPlusCircle, BsTrashFill } from "react-icons/bs";
import { BsFillCalendar3RangeFill } from "react-icons/bs";
import { FaRegEye } from "react-icons/fa";
import { BsHandThumbsUp, BsFillBellFill } from "react-icons/bs";
import { MdBookmarkBorder, MdChatBubble } from "react-icons/md";


const STATUS_STYLES = {
    Active: "bg-green-50 text-green-700",
    Draft: "bg-amber-50 text-amber-700",
    Disabled: "bg-red-50 text-red-700",
};

function StatusBadge({ status }) {
    return (
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_STYLES[status] || "bg-gray-100 text-gray-600"}`}>
            {status}
        </span>
    );
}

const COLOR_MAP = {
    green: "bg-green-50 text-green-600",
    blue: "bg-blue-50 text-blue-600",
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-amber-600",
};

function StatCard({ Icon, color, value, label }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 flex items-center gap-4">
            <div className={`w-12 h-12 shrink-0 flex items-center justify-center rounded-xl ${COLOR_MAP[color]} text-xl`}>
                <Icon  />
            </div>
            <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-none">{value ?? 0}</h3>
                <p className="text-xs text-gray-500 mt-1">{label}</p>
            </div>
        </div>
    );
}

function NOTI_ICON(type) {
    if (type === "Like") return { icon: BsHandThumbsUp, color: "text-blue-600 bg-blue-50" };
    if (type === "Comment") return { icon: MdChatBubble, color: "text-green-600 bg-green-50" };
    if (type === "Bookmark") return { icon: MdBookmarkBorder, color: "text-red-600 bg-red-50" };
    return { icon: BsFillBellFill, color: "text-gray-600 bg-gray-50" };
}

function NOTI_TEXT(n) {
    const title = n.post?.title?.slice(0, 30) + "...";
    if (n.type === "Like") return <>Someone liked your post <b>{title}</b></>;
    if (n.type === "Comment") return <>You have a new comment on <b>{title}</b></>;
    if (n.type === "Bookmark") return <>Someone bookmarked your post <b>{title}</b></>;
    return null;
}

function Dashboard() {
    const [stats, setStats] = useState({});
    const [posts, setPosts] = useState([]);
    const [comments, setComments] = useState([]);
    const [noti, setNoti] = useState([]);

    const userId = useUserData()?.user_id;

    const fetchDashboardData = async () => {
        const stats_res = await apiInstance.get(`author/dashboard/stats/${userId}/`);
        setStats(stats_res.data[0] || {});

        const post_res = await apiInstance.get(`author/dashboard/post-list/${userId}/`);
        setPosts(post_res.data);

        const comment_res = await apiInstance.get(`author/dashboard/comment-list/`);
        setComments(comment_res.data);

        const noti_res = await apiInstance.get(`author/dashboard/noti-list/${userId}/`);
        setNoti(noti_res.data);
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const handleMarkNotiAsSeen = async (notiId) => {
        await apiInstance.post("author/dashboard/noti-mark-seen/", { noti_id: notiId });
        fetchDashboardData();
        Toast("success", "Notification seen", "");
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">

                {/* ── Stat cards ── */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard Icon={FaRegEye} color="green" value={stats.views} label="Total views" />
                    <StatCard Icon={BsPencilSquare} color="blue" value={stats.posts} label="Posts" />
                    <StatCard Icon={BsHeart} color="red" value={stats.likes} label="Likes" />
                    <StatCard Icon={BsBookmark}color="amber" value={stats.bookmarks} label="Bookmarks" />
                </div>

                {/* ── Three column summary ── */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Posts */}
                    <div className="bg-white border border-gray-200 rounded-xl flex flex-col">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-800">All posts ({stats.posts ?? 0})</h3>
                            
                            <BsGrid1X2Fill className="text-red-500"/>
                        </div>
                        <div className="p-5 flex-1 space-y-4">
                            {posts?.slice(0, 3).map((p, index) => (
                                <div key={p.id || index} className="flex gap-3">
                                    <img
                                        src={p.image}
                                        alt={p.title}
                                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                                    />
                                    <div className="min-w-0">
                                        <Link to={`/detail/${p.slug}/`} className="text-sm font-medium text-gray-800 hover:text-blue-600 transition line-clamp-2">
                                            {p.title}
                                        </Link>
                                        <div className="flex flex-wrap gap-x-3 text-xs text-gray-500 mt-1.5">
                                            <span><BsFillCalendar3RangeFill className="mr-1"/>{moment(p.date).format("DD MMM, YYYY")}</span>
                                            <span><FaRegEye className="mr-1"/>{p.view}</span>
                                            <span><BsHandThumbsUp className="mr-1"/>{p.likes?.length || 0}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {posts?.length === 0 && <p className="text-sm text-gray-400">No posts yet.</p>}
                        </div>
                        <Link to="/posts/" className="text-center text-sm font-medium text-gray-700 hover:text-blue-600 border-t border-gray-100 py-3 transition">
                            View all posts
                        </Link>
                    </div>

                    {/* Comments */}
                    <div className="bg-white border border-gray-200 rounded-xl flex flex-col">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-800">Comments ({comments?.length ?? 0})</h3>
                            <i className="bi bi-chat-left-quote-fill text-green-500" />
                        </div>
                        <div className="p-5 flex-1 space-y-4">
                            {comments?.slice(0, 3).map((c, index) => (
                                <div key={c.id || index} className="flex gap-3">
                                    <img
                                        src="https://as1.ftcdn.net/v2/jpg/03/53/11/00/1000_F_353110097_nbpmfn9iHlxef4EDIhXB1tdTD0lcWhG9.jpg"
                                        alt={c.name}
                                        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                                    />
                                    <div className="min-w-0">
                                        <p className="text-sm text-gray-800 line-clamp-2">{c.comment}</p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            by {c.name} &middot; {moment(c.date).format("DD MMM, YYYY")}
                                        </p>
                                    </div>
                                </div>
                            ))}
                            {comments?.length === 0 && <p className="text-sm text-gray-400">No comments yet.</p>}
                        </div>
                        <Link to="/comments/" className="text-center text-sm font-medium text-gray-700 hover:text-blue-600 border-t border-gray-100 py-3 transition">
                            View all comments
                        </Link>
                    </div>

                    {/* Notifications */}
                    <div className="bg-white border border-gray-200 rounded-xl flex flex-col">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                            <h3 className="text-sm font-semibold text-gray-800">Notifications</h3>
                            <i className="bi bi-bell-fill text-amber-500" />
                        </div>
                        <div className="p-5 flex-1 space-y-4 max-h-80 overflow-y-auto">
                            {noti?.slice(0, 3)?.map((n, index) => {
                                const { icon, color } = NOTI_ICON(n.type);
                                return (
                                    <div key={n.id || index} className="flex gap-3">
                                        <div className={`w-9 h-9 shrink-0 flex items-center justify-center rounded-lg ${color}`}>
                                            <icon className="text-sm"/>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm text-gray-800">{NOTI_TEXT(n)}</p>
                                            <div className="flex items-center gap-2 mt-1.5">
                                                <span className="text-xs text-gray-400">5 min ago</span>
                                                <button
                                                    onClick={() => handleMarkNotiAsSeen(n.id)}
                                                    className="text-xs font-medium text-blue-600 hover:underline"
                                                >
                                                    Mark as seen
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                            {noti?.length === 0 && <p className="text-sm text-gray-400">No notifications yet.</p>}
                        </div>
                        <Link to="/notifications/" className="text-center text-sm font-medium text-gray-700 hover:text-blue-600 border-t border-gray-100 py-3 transition">
                            View all notifications
                        </Link>
                    </div>
                </div>

                {/* ── All posts table ── */}
                <div className="bg-white border border-gray-200 rounded-xl">
                    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                        <h3 className="text-sm font-semibold text-gray-800">
                            All blog posts <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full ml-1">{posts?.length ?? 0}</span>
                        </h3>
                        <Link
                            to="/add-post/"
                            className="flex items-center gap-1.5 text-xs font-medium bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition"
                        >
                            Add new <BsPlusCircle />
                        </Link>
                    </div>

                    {/* Desktop table */}
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                                    <th className="px-5 py-3">Article</th>
                                    <th className="px-5 py-3">Views</th>
                                    <th className="px-5 py-3">Published</th>
                                    <th className="px-5 py-3">Category</th>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {posts?.map((p, index) => (
                                    <tr key={p.id || index} className="hover:bg-gray-50/60 transition">
                                        <td className="px-5 py-3 font-medium text-gray-800 max-w-xs truncate">{p?.title}</td>
                                        <td className="px-5 py-3 text-gray-600">{p.view}</td>
                                        <td className="px-5 py-3 text-gray-600">{moment(p.date).format("DD MMM, YYYY")}</td>
                                        <td className="px-5 py-3 text-gray-600">{p.category?.title}</td>
                                        <td className="px-5 py-3"><StatusBadge status={p.status} /></td>
                                        <td className="px-5 py-3">
                                            <div className="flex justify-end gap-2">
                                                <Link to={`/edit-post/${p.id}/`} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-blue-600 hover:bg-blue-50 transition" title="Edit">
                                                   <BsPencilSquare className="text-xs" />
                                                </Link>
                                                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-red-500 hover:bg-red-50 transition" title="Delete">
                                                    <BsTrashFill className="text-xs" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile cards */}
                    <div className="md:hidden divide-y divide-gray-100">
                        {posts?.map((p, index) => (
                            <div key={p.id || index} className="p-4 flex gap-3">
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-800 truncate">{p?.title}</p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {moment(p.date).format("DD MMM, YYYY")} &middot; {p.view} views
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <StatusBadge status={p.status} />
                                        <span className="text-xs text-gray-400">{p.category?.title}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2 shrink-0">
                                    <Link to={`/edit-post/${p.id}/`} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-blue-600">
                                        <BsPencilSquare className="text-xs" />
                                    </Link>
                                    <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-red-500">
                                        <BsTrashFill className="text-xs" />
                                    </button>
                                    
                                </div>
                            </div>
                        ))}
                        {posts?.length === 0 && <p className="p-5 text-sm text-gray-400">No posts yet.</p>}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Dashboard;