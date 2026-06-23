import React, { useState, useEffect } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";
import { useParams } from "react-router";

import apiInstance from "../../utils/axios";
import moment from "moment";
import Toast from "../../plugin/Toast";

const inputClass =
    "w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition";

function Detail() {
    const [post, setPost] = useState({});
    const [tags, setTags] = useState([]);
    const [createComment, setCreateComment] = useState({ full_name: "", email: "", comment: "" });

    const param = useParams();

    const fetchPost = async () => {
        const response = await apiInstance.get(`post/detail/${param.slug}/`);
        setPost(response.data);

        const tagArray = response.data?.tags?.split(",");
        setTags(tagArray || []);
    };

    useEffect(() => {
        fetchPost();
    }, []);

    const handleCreateCommentChange = (event) => {
        setCreateComment({
            ...createComment,
            [event.target.name]: event.target.value,
        });
    };

    const handleCreateCommentSubmit = async (e) => {
        e.preventDefault();

        const jsonData = {
            post_id: post?.id,
            name: createComment.full_name,
            email: createComment.email,
            comment: createComment.comment,
        };

        await apiInstance.post(`post/comment-post/`, jsonData);
        fetchPost();
        Toast("success", "Comment posted.", "");
        setCreateComment({ full_name: "", email: "", comment: "" });
    };


    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            {/* Title */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 text-center">
                {post.category?.title && (
                    <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-red-100 text-red-600 mb-3">
                        {post.category.title}
                    </span>
                )}
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">{post.title}</h1>
            </section>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

                    {/* ── Sidebar ── */}
                    <aside className="lg:col-span-3 ">
                        <div className="lg:sticky lg:top-24 bg-white border border-gray-200 rounded-xl p-5 text-center">
                            <img
                                src={post.profile?.image}
                                alt={post.profile?.full_name}
                                className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border border-gray-200"
                            />
                            <h3 className="text-sm font-semibold text-gray-800">{post.profile?.full_name}</h3>
                            <p className="text-xs text-gray-500 mt-1">{post.profile?.bio}</p>

                            <hr className="my-4 border-gray-100" />

                            <ul className="space-y-2 text-xs text-gray-500 text-left">
                                <li className="flex items-center gap-2">
                                    <i className="bi bi-calendar3 text-blue-600" />
                                    {moment(post.date).format("DD MMM, YYYY")}
                                </li>
                                <li className="flex items-center gap-2">
                                    <i className="bi bi-clock text-blue-600" />
                                    5 min read
                                </li>
                                <li className="flex items-center gap-2">
                                    <i className="bi bi-hand-thumbs-up text-blue-600" />
                                    {post.likes?.length || 0} likes
                                </li>
                                <li className="flex items-center gap-2">
                                    <i className="bi bi-eye text-blue-600" />
                                    {post.view} views
                                </li>
                            </ul>

                            {tags?.length > 0 && (
                                <>
                                    <hr className="my-4 border-gray-100" />
                                    <div className="flex flex-wrap gap-1.5">
                                        {tags.map((t, index) => (
                                            <span
                                                key={index}
                                                className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-600"
                                            >
                                                #{t}
                                            </span>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </aside>

                    {/* ── Main content ── */}
                    <div className="lg:col-span-9">
                        {/* Body */}
                        <div
                            className="prose prose-sm sm:prose-base max-w-none text-gray-700 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: post.description }}
                        />

                        <hr className="my-8 border-gray-200" />

                        {/* Author card */}
                        <div className="flex flex-col sm:flex-row gap-4 bg-white border border-gray-200 rounded-xl p-5 mb-8">
                            <img
                                src={post.profile?.image}
                                alt={post.profile?.full_name}
                                className="w-16 h-16 rounded-full object-cover border border-gray-200 flex-shrink-0"
                            />
                            <div>
                                <h4 className="text-sm font-semibold text-gray-800">{post.profile?.full_name}</h4>
                                <p className="text-xs text-gray-500 mt-0.5">{post.profile?.bio}</p>
                                <p className="text-sm text-gray-600 mt-2">{post.profile?.about}</p>
                                <div className="flex gap-3 mt-2.5">
                                    {post.profile?.facebook && (
                                        <a href={post.facebook} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600 transition">
                                            <i className="bi bi-facebook" />
                                        </a>
                                    )}
                                    {post.profile?.twitter && (
                                        <a href={post.twitter} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600 transition">
                                            <i className="bi bi-twitter-x" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Comments */}
                        <h3 className="text-base font-semibold text-gray-800 mb-4">
                            {post.comments?.length || 0} comments
                        </h3>

                        <div className="space-y-3 mb-8">
                            {post.comments?.map((c, index) => (
                                <div key={index} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-3">
                                    <img
                                        src="https://as1.ftcdn.net/v2/jpg/03/53/11/00/1000_F_353110097_nbpmfn9iHlxef4EDIhXB1tdTD0lcWhG9.jpg"
                                        alt={c.name}
                                        className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                                    />
                                    <div>
                                        <div className="flex items-baseline gap-2 mb-1">
                                            <h5 className="text-sm font-semibold text-gray-800">{c.name}</h5>
                                            <span className="text-xs text-gray-400">{moment(c.date).format("DD MMM, YYYY")}</span>
                                        </div>
                                        <p className="text-sm text-gray-700">{c.comment}</p>
                                        {c.reply && (
                                            <p className="text-sm text-gray-500 mt-2 pl-3 border-l-2 border-gray-200">
                                                Reply: {c.reply}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Comment form */}
                        <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6">
                            <h3 className="text-base font-semibold text-gray-800">Leave a reply</h3>
                            <p className="text-xs text-gray-500 mt-1 mb-5">
                                Your email address will not be published. Required fields are marked *
                            </p>

                            <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleCreateCommentSubmit}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Name *</label>
                                    <input
                                        required
                                        onChange={handleCreateCommentChange}
                                        name="full_name"
                                        value={createComment.full_name}
                                        type="text"
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                                    <input
                                        required
                                        onChange={handleCreateCommentChange}
                                        name="email"
                                        value={createComment.email}
                                        type="email"
                                        className={inputClass}
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Comment *</label>
                                    <textarea
                                        required
                                        onChange={handleCreateCommentChange}
                                        name="comment"
                                        value={createComment.comment}
                                        rows={4}
                                        className={inputClass}
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <button
                                        type="submit"
                                        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-blue-700 transition"
                                    >
                                        Post comment <i className="bi bi-send" />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Detail;