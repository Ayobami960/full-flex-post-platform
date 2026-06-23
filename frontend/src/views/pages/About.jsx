import React from "react";
import Header from "../partials/Header";
import Footer from "../partials/Footer";

const TEAM = [
    {
        name: "Louis Ferguson",
        role: "Editor in Chief",
        image: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3",
    },
    {
        name: "Frances Guerrero",
        role: "Managing Editor",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVSPtLWfht2p015onFngljcoIuA9xc8h3RLA&usqp=CAU",
    },
    {
        name: "Larry Lawson",
        role: "Director, Graphics",
        image: "https://www.byrdie.com/thmb/aZWxblVz7BMxeObHtJEKX_ddV3c=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Stocksy_txpce733110Uae300_Medium_4082489-df45caed45cd449b806f9ce16a20804a.jpg",
    },
    {
        name: "Louis Crawford",
        role: "Editor, Coverage",
        image: "https://static.vecteezy.com/system/resources/previews/036/442/773/non_2x/ai-generated-portrait-of-a-young-japanese-man-no-facial-expression-half-body-shot-facing-the-camera-isolated-white-background-ai-generative-free-photo.jpg",
    },
];

const SERVICES = [
    {
        title: "Global news services",
        image: "https://www.aspistrategist.org.au/wp-content/uploads/2023/11/GettyImages-467714941-1024x764.jpg",
        text: "Original reporting from a network of correspondents covering the stories that cross borders.",
    },
    {
        title: "Commercial services",
        image: "https://www.varletmachines.com/sites/default/files/styles/large/public/2022-04/Commercial.png?itok=jE81FZ_E",
        text: "Market analysis and business coverage built for readers who make decisions with it.",
    },
    {
        title: "Public services",
        image: "https://www.columbiasouthern.edu/media/azmjow33/fire-ems-cj-public-service.jpg",
        text: "Civic and community reporting that keeps readers informed about what affects them directly.",
    },
];

function About() {
    return (
        <div className="bg-gray-50 min-h-screen">
            <Header />

            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">

                {/* ── Story ── */}
                <section className="mb-14">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Our story</h1>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4">
                        We started as a small newsroom with one simple belief: readers deserve coverage
                        that respects their time and their intelligence. That belief still shapes every
                        story we publish today.
                    </p>
                    <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
                        What began as a handful of writers covering local stories has grown into a
                        publication trusted across a wide range of beats — without losing the editorial
                        standards we started with. We fact-check rigorously, credit our sources, and
                        correct ourselves quickly when we get something wrong.
                    </p>

                    <h2 className="text-lg font-semibold text-gray-800 mt-8 mb-3">What guides our reporting</h2>
                    <ul className="space-y-2.5 text-sm sm:text-base text-gray-600">
                        {[
                            "Independence from outside influence in what we choose to cover.",
                            "Clear sourcing — readers can always see where a claim comes from.",
                            "Corrections issued promptly and visibly, not buried.",
                            "A newsroom that reflects the communities we report on.",
                        ].map((point) => (
                            <li key={point} className="flex gap-2.5">
                                <i className="bi bi-check2-circle text-blue-600 mt-0.5 flex-shrink-0" />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* ── Team ── */}
                <section className="mb-14">
                    <div className="flex items-center gap-2.5 mb-6">
                        <span className="text-2xl">👥</span>
                        <h2 className="text-xl font-semibold text-gray-800">Our team</h2>
                        <div className="flex-1 h-px bg-gray-200 ml-2" />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6">
                        {TEAM.map((member) => (
                            <div key={member.name} className="text-center">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover mx-auto mb-3 border border-gray-200"
                                />
                                <h3 className="text-sm font-semibold text-gray-800">{member.name}</h3>
                                <p className="text-xs text-gray-500 mt-0.5">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── Services ── */}
                <section>
                    <div className="flex items-center gap-2.5 mb-6">
                        <span className="text-2xl">🗞️</span>
                        <h2 className="text-xl font-semibold text-gray-800">What we do</h2>
                        <div className="flex-1 h-px bg-gray-200 ml-2" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        {SERVICES.map((service) => (
                            <div
                                key={service.title}
                                className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                            >
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-36 sm:h-40 object-cover"
                                />
                                <div className="p-4">
                                    <h3 className="text-sm font-semibold text-gray-800 mb-1.5">{service.title}</h3>
                                    <p className="text-xs text-gray-500 leading-relaxed">{service.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default About;