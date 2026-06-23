import React, { useEffect, useState } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";
import { Link, useNavigate } from "react-router";

import apiInstance from "../../utils/axios";
import useUserData from "../../plugin/useUserData";
import Toast from "../../plugin/Toast";
import Swal from "sweetalert2";

const inputClass =
    "w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition";

function AddPost() {
    const [post, setCreatePost] = useState({ image: "", title: "", description: "", category: "", tags: "", status: "Active" });
    const [imagePreview, setImagePreview] = useState("");
    const [categoryList, setCategoryList] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const userId = useUserData()?.user_id;
    const navigate = useNavigate();

    const fetchCategory = async () => {
        const response = await apiInstance.get(`post/category/list/`);
        setCategoryList(response.data);
    };
    useEffect(() => {
        fetchCategory();
    }, []);

    const handleCreatePostChange = (event) => {
        setCreatePost({
            ...post,
            [event.target.name]: event.target.value,
        });
    };

    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];
        const reader = new FileReader();

        reader.onloadend = () => {
            setImagePreview(reader.result);
            setCreatePost((prev) => ({
                ...prev,
                image: { file: selectedFile, preview: reader.result },
            }));
        };
        if (selectedFile) {
            reader.readAsDataURL(selectedFile);
        }
    };

    const handleCreatePost = async (e) => {
        e.preventDefault();
        if (!post.title || !post.description || !post.image) {
            Toast("error", "All fields are required to create a post");
            return;
        }

        setIsLoading(true);

        const formdata = new FormData();
        formdata.append("user_id", userId);
        formdata.append("title", post.title);
        formdata.append("image", post.image.file);
        formdata.append("description", post.description);
        formdata.append("tags", post.tags);
        formdata.append("category", post.category);
        formdata.append("post_status", post.status);

        try {
            await apiInstance.post("author/dashboard/post-create/", formdata, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setIsLoading(false);
            Swal.fire({ icon: "success", title: "Post created successfully." });
            navigate("/posts/");
        } catch (error) {
            console.log(error);
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
                {/* Hero */}
                <div className="bg-blue-600 rounded-2xl px-5 sm:px-8 py-6 sm:py-8 mb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold text-white">Create blog post</h1>
                            <p className="text-sm text-blue-100 mt-1">Use the article builder below to write your article.</p>
                        </div>
                        <Link
                            to="/posts/"
                            className="self-start sm:self-auto flex items-center gap-1.5 text-sm font-medium bg-white text-gray-700 px-4 py-2 rounded-lg hover:bg-blue-50 transition"
                        >
                            <i className="bi bi-arrow-left" /> Back to posts
                        </Link>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleCreatePost} className="bg-white border border-gray-200 rounded-xl">
                    <div className="px-5 sm:px-6 py-4 border-b border-gray-100">
                        <h4 className="text-sm font-semibold text-gray-800">Basic information</h4>
                    </div>

                    <div className="p-5 sm:p-6 space-y-5">
                        {/* Preview */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Preview</label>
                            <img
                                src={imagePreview || "https://www.eclosio.ong/wp-content/uploads/2018/08/default.png"}
                                alt="Preview"
                                className="w-full h-48 sm:h-72 object-cover rounded-xl border border-gray-200"
                            />
                        </div>

                        {/* Thumbnail upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Thumbnail</label>
                            <input onChange={handleFileChange} name="image" type="file" className={inputClass} />
                        </div>

                        {/* Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
                            <input onChange={handleCreatePostChange} name="title" value={post.title} type="text" className={inputClass} />
                            <p className="text-xs text-gray-400 mt-1.5">Write a 60 character post title.</p>
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Post category</label>
                            <select name="category" value={post.category} onChange={handleCreatePostChange} className={inputClass}>
                                <option value="">-------------</option>
                                {categoryList?.map((c, index) => (
                                    <option key={c?.id || index} value={c?.id}>{c?.title}</option>
                                ))}
                            </select>
                            <p className="text-xs text-gray-400 mt-1.5">Help people find your posts by choosing categories that represent it.</p>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Post description</label>
                            <textarea onChange={handleCreatePostChange} name="description" value={post.description} rows={8} className={inputClass} />
                            <p className="text-xs text-gray-400 mt-1.5">A brief summary of your post.</p>
                        </div>

                        {/* Tags */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Tags</label>
                            <input onChange={handleCreatePostChange} name="tags" value={post.tags} type="text" placeholder="health, medicine, fitness" className={inputClass} />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                            <select onChange={handleCreatePostChange} name="status" value={post.status} className={inputClass}>
                                <option value="Active">Active</option>
                                <option value="Draft">Draft</option>
                                <option value="Disabled">Disabled</option>
                            </select>
                        </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-6">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white text-sm font-medium py-3 rounded-lg hover:bg-blue-700 disabled:opacity-60 transition"
                        >
                            {isLoading ? (
                                <>Creating post… <i className="bi bi-arrow-repeat animate-spin" /></>
                            ) : (
                                <>Create post <i className="bi bi-check-circle" /></>
                            )}
                        </button>
                    </div>
                </form>
            </main>

            <Footer />
        </div>
    );
}

export default AddPost;