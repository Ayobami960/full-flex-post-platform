import { useState, useEffect } from "react";
import { Link } from "react-router";
import moment from "moment";

import Header from "../partials/Header";
import Footer from "../partials/Footer";
import apiInstance from "../../utils/axios";
import useUserData from "../../plugin/useUserData";
import Toast from "../../plugin/Toast";
import { BsCalculator, BsHandThumbsUp, BsPerson } from "react-icons/bs";
import { MdBookmarkBorder } from "react-icons/md";
import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";
import { FaRegEye } from "react-icons/fa";

/* ─── Badge ─────────────────────────────────────────────────── */
function Badge({ label }) {
    return (
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
            {label}
        </span>
    );
}

/* ─── PostCard ───────────────────────────────────────────────── */
function PostCard({ p, onLike, onBookmark }) {
    const category = p.category?.title || "General";

    return (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">

            {/* Thumbnail */}
            <div className="relative shrink-0">
                <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-40 object-cover"
                />
                <div className="absolute top-2.5 left-2.5">
                    <Badge label={category} />
                </div>
            </div>

            {/* Body */}
            <div className="p-4 flex flex-col flex-1">
                <Link
                    to={`/${p.slug}`}
                    className="text-sm font-semibold text-gray-800 leading-snug mb-2.5 hover:text-blue-600 transition line-clamp-2"
                >
                    {p.title}
                </Link>

                {/* Meta */}
                <div className="flex flex-row gap-1.5 text-xs text-gray-500 mb-3 flex-1">
                    <span className="flex gap-0.5"><BsPerson className=" mr-1" />{p.profile?.full_name?.slice(0,2).toUpperCase() || ""}</span>
                    <span className="flex gap-0.5"><BsCalculator className="bi bi-calendar3 mr-1" />{moment(p.date).format("DD MMM, YYYY")}</span>
                    <span className="flex gap-0.5"><FaRegEye className="mr-1" />{p.view?.toLocaleString()} views</span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 border-t border-gray-100 pt-2.5">
                    <button
                        onClick={() => onBookmark(p.id)}
                        title="Bookmark"
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 hover:border-gray-300 transition text-sm"
                    >
                        <MdBookmarkBorder/>
                    </button>
                    <button
                        onClick={() => onLike(p.id)}
                        title="Like"
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-blue-500 hover:bg-blue-50 hover:border-blue-300 transition text-sm"
                    >
                       
                        <BsHandThumbsUp/>
                    </button>
                    <span className="text-xs text-gray-400">{p.likes?.length || 0}</span>
                    <Link
                        to={`/${p.slug}`}
                        className="ml-auto text-xs font-medium text-blue-600 flex items-center gap-1 hover:gap-2 transition-all"
                    >
                        Read <RiArrowRightSLine  className="text-xs"/>
                    </Link>
                </div>
            </div>
        </div>
    );
}

/* ─── Skeleton card ──────────────────────────────────────────── */
function SkeletonCard() {
    return (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden animate-pulse">
            <div className="w-full h-40 bg-gray-200" />
            <div className="p-4 space-y-2.5">
                <div className="h-3.5 bg-gray-200 rounded w-full" />
                <div className="h-3.5 bg-gray-200 rounded w-4/5" />
                <div className="h-3 bg-gray-100 rounded w-1/2 mt-2" />
                <div className="h-3 bg-gray-100 rounded w-1/3" />
            </div>
        </div>
    );
}

/* ─── Pagination ─────────────────────────────────────────────── */
function Pagination({ currentPage, totalPages, onChange }) {
    if (totalPages <= 1) return null;
    return (
        <div className="flex items-center justify-center gap-1.5 mt-8">
            <button
                disabled={currentPage === 1}
                onClick={() => onChange(currentPage - 1)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
                <RiArrowLeftSLine className=" text-xs" /> Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                    key={n}
                    onClick={() => onChange(n)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium border transition ${
                        currentPage === n
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                    }`}
                >
                    {n}
                </button>
            ))}

            <button
                disabled={currentPage === totalPages}
                onClick={() => onChange(currentPage + 1)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
                Next <RiArrowRightSLine className=" text-xs" />
            </button>
        </div>
    );
}

/* ─── Section heading ────────────────────────────────────────── */
function SectionHeading({ emoji, title }) {
    return (
        <div className="flex items-center gap-2.5 mb-6">
            <span className="text-2xl">{emoji}</span>
            <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
            <div className="flex-1 h-px bg-gray-200 ml-2" />
        </div>
    );
}

/* ─── Main page ──────────────────────────────────────────────── */
const ITEMS_PER_PAGE = 8;

function Index() {
    const [posts, setPosts] = useState([]);
    const [popularPosts, setPopularPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);

    const fetchPosts = async () => {
        const response = await apiInstance.get("post/lists/");
        setPosts(response.data);
        setPopularPosts([...response.data].sort((a, b) => b.view - a.view).slice(0, 4));
    };

    const fetchCategories = async () => {
        const response = await apiInstance.get("post/category/list/");
        setCategories(response.data);
    };

    useEffect(() => {
        Promise.all([fetchPosts(), fetchCategories()]).finally(() => setLoading(false));
    }, []);

    const totalPages = Math.ceil(posts.length / ITEMS_PER_PAGE);
    const paginatedPosts = posts.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleLikePost = async (postId) => {
        const jsonData = { user_id: useUserData()?.user_id, post_id: postId };
        const response = await apiInstance.post("post/like-post/", jsonData);
        Toast("success", response.data.message, "");
        fetchPosts();
    };

    const handleBookmarkPost = async (postId) => {
        const jsonData = { user_id: useUserData()?.user_id, post_id: postId };
        const response = await apiInstance.post("post/bookmark-post/", jsonData);
        Toast("success", response.data.message, "");
        fetchPosts();
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            <main className="max-w-7xl mx-auto px-6 py-10">

                {/* ── Trending Articles ── */}
                <section className="mb-14">
                    <SectionHeading emoji="🔥" title="Trending Articles" />
                    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
                        {loading
                            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
                            : paginatedPosts.map((p, i) => (
                                <PostCard
                                    key={p.id || i}
                                    p={p}
                                    onLike={handleLikePost}
                                    onBookmark={handleBookmarkPost}
                                />
                            ))}
                    </div>
                    <Pagination currentPage={currentPage} totalPages={totalPages} onChange={setCurrentPage} />
                </section>

                {/* ── Categories ── */}
                {categories.length > 0 && (
                    <section className="mb-14">
                        <SectionHeading emoji="🗂️" title="Browse by Category" />
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {categories.map((c, i) => (
                                <Link
                                    key={c.id || i}
                                    to={`/category/${c.slug}/`}
                                    className="group block bg-white border border-gray-200 rounded-xl overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                                >
                                    <img
                                        src={c.image}
                                        alt={c.title}
                                        className="w-full h-20 object-cover"
                                    />
                                    <div className="p-2.5">
                                        <p className="text-xs font-semibold text-gray-800 truncate group-hover:text-blue-600 transition">
                                            {c.title}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-0.5">{c.post_count} articles</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* ── Popular Articles ── */}
                {popularPosts.length > 0 && (
                    <section>
                        <SectionHeading emoji="📈" title="Popular Articles" />
                        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
                            {popularPosts.map((p, i) => (
                                <PostCard
                                    key={p.id || i}
                                    p={p}
                                    onLike={handleLikePost}
                                    onBookmark={handleBookmarkPost}
                                />
                            ))}
                        </div>
                    </section>
                )}

            </main>

            <Footer />
        </div>
    );
}

export default Index;