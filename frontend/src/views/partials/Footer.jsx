import React from "react";
import { Link } from "react-router";

function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200 mt-12">
            <div className="max-w-7xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-6">

                {/* Brand */}
                <div>
                    <img src="/logo.png" className="h-8 w-auto mb-2" alt="Logo" />
                    <p className="text-sm text-gray-500">
                        © 2019–2024{" "}
                        <a
                            href="https://youtube.com/@desphixs/"
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 font-medium hover:underline"
                        >
                            Desphixs
                        </a>
                        . All rights reserved.
                    </p>
                </div>

                {/* Quick links */}
                <nav className="flex gap-1 flex-wrap">
                    {[
                        { label: "Home", to: "/" },
                        { label: "About", to: "/about/" },
                        { label: "Contact", to: "/contact/" },
                        { label: "Category", to: "/category/" },
                    ].map(({ label, to }) => (
                        <Link
                            key={to}
                            to={to}
                            className="px-3 py-1.5 text-sm text-gray-500 rounded-md hover:text-gray-900 hover:bg-gray-100 transition"
                        >
                            {label}
                        </Link>
                    ))}
                </nav>

                {/* Social icons */}
                <div className="flex gap-2">
                    {[
                        { href: "https://facebook.com/desphixs", icon: "bi-facebook", label: "Facebook" },
                        { href: "https://twitter.com/desphixs", icon: "bi-twitter-x", label: "X / Twitter" },
                        { href: "https://youtube.com/@desphixs", icon: "bi-youtube", label: "YouTube" },
                    ].map(({ href, icon, label }) => (
                        <a
                            key={href}
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={label}
                            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 text-base hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition"
                        >
                            <i className={`bi ${icon}`} />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}

export default Footer;