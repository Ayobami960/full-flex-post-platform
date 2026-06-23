import { useState, useEffect } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";
import { Link, useParams } from "react-router";
import moment from "moment";

import apiInstance from "../../utils/axios";

const ITEMS_PER_PAGE = 8;

function PostCard({ p }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
            <img
                src={p.image}
                alt={p.title}
                className="w-full h-40 object-cover flex-shrink-0"
            />
            <div className="p-4 flex flex-col flex-1">
                <Link
                    to={`/${p.slug}`}
                    className="text-sm font-semibold text-gray-800 leading-snug mb-2.5 hover:text-blue-600 transition line-clamp-2"
                >
                    {p.title}
                </Link>
                <div className="flex flex-col gap-1 text-xs text-gray-500 mt-auto">
                    <span><i className="bi bi-person mr-1" />{p?.profile?.full_name}</span>
                    <span><i className="bi bi-calendar3 mr-1" />{moment(p.date).format("DD MMM, YYYY")}</span>
                    <span><i className="bi bi-eye mr-1" />{p.view} views</span>
                </div>
            </div>
        </div>
    );
}

function SkeletonCard() {
    return (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden animate-pulse">
            <div className="w-full h-40 bg-gray-200" />
            <div className="p-4 space-y-2.5">
                <div className="h-3.5 bg-gray-200 rounded w-full" />
                <div className="h-3.5 bg-gray-200 rounded w-4/5" />
                <div className="h-3 bg-gray-100 rounded w-1/2 mt-2" />
            </div>
        </div>
    );
}

function Pagination({ currentPage, totalPages, onChange }) {
    if (totalPages <= 1) return null;
    return (
        <div className="flex items-center justify-center gap-1.5 mt-8 flex-wrap">
            <button
                disabled={currentPage === 1}
                onClick={() => onChange(currentPage - 1)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
                <i className="bi bi-arrow-left text-xs" /> Prev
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
                Next <i className="bi bi-arrow-right text-xs" />
            </button>
        </div>
    );
}

function Category() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const param = useParams();

    const fetchPosts = async () => {
        const response = await apiInstance.get(`post/category/posts/${param.slug}/`);
        setPosts(response.data);
        setLoading(false);
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(posts.length / ITEMS_PER_PAGE);
    const postItems = posts.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
                {/* Heading */}
                <div className="flex items-center gap-2.5 mb-8">
                    <i className="bi bi-grid-fill text-xl text-blue-600" />
                    <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">
                        {posts[0]?.category?.title || "Category"}
                        <span className="text-gray-400 font-normal text-base ml-2">
                            {posts.length} {posts.length === 1 ? "article" : "articles"}
                        </span>
                    </h1>
                    <div className="flex-1 h-px bg-gray-200 ml-2" />
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {loading
                        ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
                        : postItems.map((p, i) => <PostCard key={p.id || i} p={p} />)}
                </div>

                {!loading && posts.length === 0 && (
                    <div className="text-center py-16 text-gray-400 text-sm">
                        No articles in this category yet.
                    </div>
                )}

                <Pagination currentPage={currentPage} totalPages={totalPages} onChange={setCurrentPage} />
            </main>

            <Footer />
        </div>
    );
}

export default Category;