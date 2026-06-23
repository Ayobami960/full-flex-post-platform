import React, { useState, useEffect } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";
import { Link } from "react-router";

import apiInstance from "../../utils/axios";
import useUserData from "../../plugin/useUserData";
import moment from "moment";
import { BsPencilSquare, BsTrashFill } from "react-icons/bs";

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

function Posts() {
    const [posts, setPosts] = useState([]);
    const userId = useUserData()?.user_id;

    const fetchPosts = async () => {
        const post_res = await apiInstance.get(`author/dashboard/post-list/${userId}/`);
        setPosts(post_res.data);
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase();
        if (query === "") {
            fetchPosts();
        } else {
            const filtered = posts.filter((p) => p.title.toLowerCase().includes(query));
            setPosts(filtered);
        }
    };

    const handleSortChange = (e) => {
        const sortValue = e.target.value;
        let sortedPosts = [...posts];

        if (sortValue === "Newest") {
            sortedPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else if (sortValue === "Oldest") {
            sortedPosts.sort((a, b) => new Date(a.date) - new Date(b.date));
        } else if (["Active", "Draft", "Disabled"].includes(sortValue)) {
            sortedPosts = posts.filter((post) => post.status === sortValue);
        } else if (sortValue === "") {
            fetchPosts();
            return;
        }

        setPosts(sortedPosts);
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
                <div className="bg-white border border-gray-200 rounded-xl">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
                        <h3 className="text-sm font-semibold text-gray-800">
                            All blog posts <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full ml-1">{posts?.length ?? 0}</span>
                        </h3>
                        <Link
                            to="/add-post/"
                            className="self-start sm:self-auto flex items-center gap-1.5 text-xs font-medium bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition"
                        >
                            Add new <i className="bi bi-plus-lg" />
                        </Link>
                    </div>

                    {/* Search + sort */}
                    <div className="flex flex-col sm:flex-row gap-3 px-5 py-4 border-b border-gray-100">
                        <div className="relative flex-1">
                            <i className="bi bi-search absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none" />
                            <input
                                onChange={handleSearch}
                                type="search"
                                placeholder="Search articles…"
                                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition"
                            />
                        </div>
                        <select
                            onChange={handleSortChange}
                            className="px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition sm:w-48"
                        >
                            <option value="">Sort by</option>
                            <option value="Newest">Newest</option>
                            <option value="Oldest">Oldest</option>
                            <option value="Active">Active</option>
                            <option value="Draft">Draft</option>
                            <option value="Disabled">Disabled</option>
                        </select>
                    </div>

                    {/* Desktop table */}
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                                    <th className="px-5 py-3">Image</th>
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
                                        <td className="px-5 py-3">
                                            <Link to={`/detail/${p.slug}/`}>
                                                <img src={p.image} alt={p.title} className="w-14 h-14 rounded-lg object-cover" />
                                            </Link>
                                        </td>
                                        <td className="px-5 py-3 font-medium text-gray-800 max-w-xs">
                                            <Link to={`/detail/${p.slug}/`} className="hover:text-blue-600 transition line-clamp-2">
                                                {p?.title}
                                            </Link>
                                        </td>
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
                                <Link to={`/detail/${p.slug}/`} className="shrink-0">
                                    <img src={p.image} alt={p.title} className="w-16 h-16 rounded-lg object-cover" />
                                </Link>
                                <div className="flex-1 min-w-0">
                                    <Link to={`/detail/${p.slug}/`} className="text-sm font-medium text-gray-800 hover:text-blue-600 transition line-clamp-2">
                                        {p?.title}
                                    </Link>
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
                    </div>

                    {posts?.length === 0 && (
                        <p className="p-8 text-center text-sm text-gray-400">No posts found.</p>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Posts;