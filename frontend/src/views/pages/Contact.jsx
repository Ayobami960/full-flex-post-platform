import React, { useState } from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";

const OFFICES = [
    {
        title: "Address information",
        address: "2492 Centennial NW, Acworth, GA, 30102",
        phone: "+123 4567 890 (Toll-free)",
        email: "desphixs@gmail.com",
        hours: "Monday to Saturday, 9:30 am to 6:00 pm",
    },
    {
        title: "Contact information",
        intro: "Get in touch with us to see how we can help you with your query.",
        address: "750 Sing Sing Rd, Horseheads, NY, 14845",
        phone: "+123 4567 890 (Toll-free)",
        email: "desphixs@gmail.com",
        hours: "Monday to Saturday, 9:00 am to 5:30 pm",
    },
];

const inputClass =
    "w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 focus:bg-white transition";

function Contact() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // submit logic here
        setIsLoading(false);
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
                {/* Heading */}
                <div className="text-center mb-10">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Contact us</h1>
                    <p className="text-sm sm:text-base text-gray-500 mt-2">
                        We&rsquo;d love to hear from you. Reach out any time.
                    </p>
                </div>

                {/* Map */}
                <div className="rounded-xl overflow-hidden border border-gray-200 mb-10">
                    <iframe
                        title="Office location"
                        className="w-full h-64 sm:h-96 grayscale"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076684379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sin!4v1586000412513!5m2!1sen!2sin"
                        style={{ border: 0 }}
                        loading="lazy"
                    />
                </div>

                {/* Offices */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                    {OFFICES.map((office) => (
                        <div key={office.title} className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6">
                            <h3 className="text-base font-semibold text-gray-800 mb-2">{office.title}</h3>
                            {office.intro && <p className="text-sm text-gray-500 mb-3">{office.intro}</p>}
                            <address className="not-italic text-sm text-gray-600 mb-3">{office.address}</address>
                            <ul className="space-y-1.5 text-sm text-gray-600">
                                <li className="flex items-center gap-2">
                                    <i className="bi bi-telephone text-blue-600" />
                                    {office.phone}
                                </li>
                                <li className="flex items-center gap-2">
                                    <i className="bi bi-envelope text-blue-600" />
                                    {office.email}
                                </li>
                                <li className="flex items-start gap-2">
                                    <i className="bi bi-clock text-blue-600 mt-0.5" />
                                    {office.hours}
                                </li>
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Message form */}
                <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-1.5">Send us a message</h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Fill in the form below and we&rsquo;ll get back to you soon. Your email address
                        won&rsquo;t be published.
                    </p>

                    <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
                            <input required name="name" type="text" value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                            <input required name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                            <input required name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="What's this about?" className={inputClass} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                            <textarea required name="message" rows={6} value={form.message} onChange={handleChange} placeholder="Write your message…" className={inputClass} />
                        </div>
                        <div className="sm:col-span-2">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-60 transition"
                            >
                                Send message <i className="bi bi-send" />
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Contact;