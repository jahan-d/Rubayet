import React from 'react';
import { Link } from 'react-router';

const Home = () => {
    return (
        <div>

            {/* ===== HERO SECTION ===== */}
            <section className="hero min-h-[80vh] bg-base-200">
                <div className="hero-content text-center">
                    <div className="max-w-2xl">
                        <h1 className="text-5xl font-bold">
                            Welcome to <span className="text-primary">Ruhan</span>
                        </h1>
                        <p className="py-6 text-gray-600">
                            A modern React application built with clean UI,
                            smooth navigation, and scalable structure.
                        </p>
                        <div className="flex justify-center gap-4">
                            <Link to="/game" className="btn btn-primary">
                                Play Game
                            </Link>
                            <Link to="/about" className="btn btn-outline">
                                Learn More
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== FEATURES SECTION ===== */}
            <section className="py-16 px-6">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Why Choose This App?
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    <div className="card bg-base-100 shadow-md">
                        <div className="card-body">
                            <h3 className="card-title">⚡ Fast</h3>
                            <p>
                                Built with React and optimized components for
                                smooth performance.
                            </p>
                        </div>
                    </div>

                    <div className="card bg-base-100 shadow-md">
                        <div className="card-body">
                            <h3 className="card-title">🎨 Clean UI</h3>
                            <p>
                                Tailwind + DaisyUI ensures a modern and readable
                                interface.
                            </p>
                        </div>
                    </div>

                    <div className="card bg-base-100 shadow-md">
                        <div className="card-body">
                            <h3 className="card-title">🧩 Scalable</h3>
                            <p>
                                Organized folder structure for easy growth and
                                maintenance.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== ABOUT PREVIEW ===== */}
            <section className="bg-base-200 py-16 px-6">
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-4">
                            About This Project
                        </h2>
                        <p className="text-gray-600">
                            This project is created to practice real-world React
                            concepts like routing, reusable components, and
                            UI consistency. It’s designed to grow into a full
                            application over time.
                        </p>
                    </div>

                    <div className="text-center">
                        <Link to="/about" className="btn btn-primary">
                            Read Full Story
                        </Link>
                    </div>
                </div>
            </section>

            {/* ===== CALL TO ACTION ===== */}
            <section className="py-16 text-center">
                <h2 className="text-3xl font-bold mb-4">
                    Ready to Explore?
                </h2>
                <p className="text-gray-600 mb-6">
                    Jump into the game section or explore more features.
                </p>
                <Link to="/game" className="btn btn-primary btn-wide">
                    Get Started
                </Link>
            </section>

        </div>
    );
};

export default Home;
