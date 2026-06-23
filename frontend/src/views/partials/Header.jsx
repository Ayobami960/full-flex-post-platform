import React, { useState } from "react";
import { Link } from "react-router";
import { useAuthStore } from "../../store/auth";
import { logout } from "../../utils/auth";
import {BsMenuButton, BsPersonBadge, BsPostageFill} from "react-icons/bs"
import {AiOutlineClose} from "react-icons/ai"

import { BsBookmark, BsGrid1X2Fill,  BsPlusCircle } from "react-icons/bs";
import { BsFillCalendar3RangeFill } from "react-icons/bs";
import { FaRegEye } from "react-icons/fa";
import { BsHandThumbsUp, BsFillBellFill } from "react-icons/bs";
import { MdBookmarkBorder, MdChatBubble } from "react-icons/md";
import { RiArrowDropDownLine } from "react-icons/ri";


const NAV_LINKS = [
    { label: "Home", to: "/" },
    { label: "Category", to: "/category/" },
    { label: "About", to: "/about/" },
    { label: "Contact", to: "/contact/" },
];

const DASHBOARD_LINKS = [
    { label: "Dashboard", to: "/dashboard/", icon: BsGrid1X2Fill },
    { label: "Posts", to: "/posts/", icon: BsPostageFill },
    { label: "Add Post", to: "/add-post/", icon: BsPlusCircle },
    { label: "Comments", to: "/comments/", icon: MdChatBubble },
    { label: "Notifications", to: "/notifications/", icon: BsFillBellFill },
    { label: "Profile", to: "/profile/", icon: BsPersonBadge },
];

function Header() {
    const isLoggedIn = useAuthStore((state) => state.allUserData !== null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dashOpen, setDashOpen] = useState(false);
    const [mobileDashOpen, setMobileDashOpen] = useState(false);

    const closeMobile = () => {
        setMobileOpen(false);
        setMobileDashOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">

            {/* ── Top bar ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">

                {/* Logo */}
                <Link to="/" className="shrink-0">
                   <h2 className="h-8 sm:h-9 w-auto! pr-10  text-red-300 font-black">
                    NextBlog
                   </h2>
                </Link>

                {/* Search — hidden on mobile, shown md+ */}
                <div className="hidden md:flex flex-1 max-w-xs relative">
                    <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none" />
                    <input
                        type="search"
                        placeholder="Search articles…"
                        className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition"
                    />
                </div>

                {/* Desktop nav — hidden on mobile */}
                <nav className="hidden lg:flex items-center gap-1 ml-auto">
                    {NAV_LINKS.map(({ label, to }) => (
                        <Link
                            key={to}
                            to={to}
                            className="px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition"
                        >
                            {label}
                        </Link>
                    ))}

                    {/* Dashboard dropdown */}
                   {isLoggedIn &&(
                     <div className="relative">
                        <button
                            onClick={() => setDashOpen((o) => !o)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition"
                        >
                            Dashboard
                            <RiArrowDropDownLine className={`text-2xl transition-transform ${dashOpen ? "rotate-180" : ""}`}/>
                        </button>
                        {dashOpen && (
                            <div className="absolute top-full right-0 mt-1.5 w-48 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50">
                                {DASHBOARD_LINKS.map(({ label, to, icon: Icon }) => (
                                    <Link
                                        key={to}
                                        to={to}
                                        onClick={() => setDashOpen(false)}
                                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition"
                                    >
                                       <Icon className="text-gray-400 text-sm"/>
                                        {label}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                   )}

                    {/* Auth buttons */}
                    <div className="flex items-center gap-2 ml-2">
                        {isLoggedIn ? (
                            <>
                                {/* <Link
                                    to="/dashboard/"
                                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition"
                                >
                                    <i className="bi bi-grid-fill text-xs" /> Dashboard
                                </Link> */}
                                <button
                                    onClick={logout}
                                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium border border-red-400 text-red-500 hover:bg-red-500 hover:text-white transition"
                                >
                                    <i className="bi bi-box-arrow-right text-xs" /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/register/"
                                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium border border-blue-500 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                                >
                                    <i className="bi bi-person-plus text-xs" /> Register
                                </Link>
                                <Link
                                    to="/login/"
                                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition"
                                >
                                    <i className="bi bi-box-arrow-in-right text-xs" /> Login
                                </Link>
                            </>
                        )}
                    </div>
                </nav>

                {/* Mobile right side: search icon + hamburger */}
                <div className="flex items-center gap-2 ml-auto lg:hidden">
                    {/* Mobile search toggle (simple — opens inline below) */}
                    <button
                        onClick={() => setMobileOpen((o) => !o)}
                        aria-label="Toggle menu"
                        className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 transition"
                    >
                        {mobileOpen ? <AiOutlineClose/> : <BsMenuButton/>}
                    </button>
                </div>
            </div>

            {/* ── Mobile drawer ── */}
            {mobileOpen && (
                <div className="lg:hidden border-t border-gray-100 bg-white px-4 pb-4">

                    {/* Mobile search */}
                    <div className="relative mt-3 mb-2">
                        <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none" />
                        <input
                            type="search"
                            placeholder="Search articles…"
                            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition"
                        />
                    </div>

                    {/* Nav links */}
                    <div className="flex flex-col">
                        {NAV_LINKS.map(({ label, to }) => (
                            <Link
                                key={to}
                                to={to}
                                onClick={closeMobile}
                                className="px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                            >
                                {label}
                            </Link>
                        ))}

                        {/* Dashboard accordion */}
                        <button
                            onClick={() => setMobileDashOpen((o) => !o)}
                            className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                        >
                            Dashboard
                            <i className={`bi bi-chevron-down text-xs transition-transform ${mobileDashOpen ? "rotate-180" : ""}`} />
                        </button>

                        {mobileDashOpen && (
                            <div className="ml-3 border-l-2 border-gray-100 pl-3 flex flex-col">
                                {DASHBOARD_LINKS.map(({ label, to, icon }) => (
                                    <Link
                                        key={to}
                                        to={to}
                                        onClick={closeMobile}
                                        className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition"
                                    >
                                        <i className={`bi ${icon} text-gray-400 text-sm`} />
                                        {label}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Auth buttons */}
                    <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-gray-100">
                        {isLoggedIn ? (
                            <>
                                <Link
                                    to="/dashboard/"
                                    onClick={closeMobile}
                                    className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition"
                                >
                                    <i className="bi bi-grid-fill" /> Dashboard
                                </Link>
                                <button
                                    onClick={() => { logout(); closeMobile(); }}
                                    className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium border border-red-400 text-red-500 hover:bg-red-500 hover:text-white transition"
                                >
                                    <i className="bi bi-box-arrow-right" /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/register/"
                                    onClick={closeMobile}
                                    className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium border border-blue-500 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                                >
                                    <i className="bi bi-person-plus" /> Register
                                </Link>
                                <Link
                                    to="/login/"
                                    onClick={closeMobile}
                                    className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition"
                                >
                                    <i className="bi bi-box-arrow-in-right" /> Login
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}

export default Header;