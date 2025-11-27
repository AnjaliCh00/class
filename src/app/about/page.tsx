"use client";

import {
    Target,
    Lightbulb,
    Users,
    Globe,
    Award,
    ArrowRight,
    CheckCircle2
} from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-white font-sans text-gray-900">

                {/* HERO SECTION */}
                <section className="relative w-full py-24 px-6 bg-gradient-to-br from-blue-50 via-white to-blue-50 overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                    <div className="container mx-auto max-w-4xl text-center relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 text-blue-700 text-sm font-medium border border-blue-200 mb-6">
                            <span>Our Story</span>
                        </div>
                        <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-gray-900 mb-6">
                            Empowering Learners <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                Worldwide
                            </span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                            At ClassesCore, our mission is to make high-quality education accessible to everyone, everywhere. We believe in the power of knowledge to transform lives.
                        </p>
                    </div>
                </section>

                {/* STATS SECTION */}
                <section className="py-12 bg-white border-y border-gray-100">
                    <div className="container mx-auto px-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            {[
                                { label: "Students", value: "10k+", icon: Users },
                                { label: "Instructors", value: "50+", icon: Award },
                                { label: "Countries", value: "20+", icon: Globe },
                                { label: "Courses", value: "100+", icon: Lightbulb },
                            ].map((stat, index) => (
                                <div key={index} className="space-y-2">
                                    <div className="flex justify-center text-blue-600 mb-2">
                                        <stat.icon size={28} />
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                                    <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* MISSION & VISION */}
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-6 max-w-6xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {/* Mission */}
                            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Target size={100} className="text-blue-600" />
                                </div>
                                <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-600/20">
                                    <Target size={28} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                                <p className="text-gray-700 leading-relaxed text-lg">
                                    To provide affordable, high-quality, and accessible education to learners across the globe, breaking down barriers to knowledge and skill development.
                                </p>
                            </div>

                            {/* Vision */}
                            <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Lightbulb size={100} className="text-indigo-600" />
                                </div>
                                <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-600/20">
                                    <Lightbulb size={28} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
                                <p className="text-gray-700 leading-relaxed text-lg">
                                    To become the world's leading platform for skill-based learning, fostering a community of lifelong learners and innovators who shape the future.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* OUR STORY */}
                <section className="py-24 bg-gray-50">
                    <div className="container mx-auto px-6 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="order-2 lg:order-1">
                                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">How It All Started</h2>
                                <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                    <p>
                                        ClassesCore began with a simple idea: education should not be a privilege, but a right. Founded in 2023 by a group of passionate educators and technologists, we set out to bridge the gap between traditional learning and modern industry demands.
                                    </p>
                                    <p>
                                        What started as a small YouTube channel has now grown into a comprehensive learning platform serving thousands of students. We are driven by the success stories of our learners who have transformed their careers through our courses.
                                    </p>
                                </div>
                                <div className="mt-8 grid grid-cols-2 gap-4">
                                    {["Industry Expert Instructors", "Project-Based Learning", "24/7 Support Community", "Career Guidance"].map((item, i) => (
                                        <div key={i} className="flex items-center gap-2 text-gray-700 font-medium">
                                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="order-1 lg:order-2 relative">
                                <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-20"></div>
                                <div className="relative h-[500px] bg-gray-200 rounded-3xl overflow-hidden shadow-2xl">
                                    <img
                                        src="/images/homepage/about.jpg"
                                        alt="Our Journey"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* TEAM SECTION */}
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-6 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
                            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                                The passionate individuals working behind the scenes to bring you the best learning experience.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { name: "Alex Johnson", role: "Founder & CEO", image: "/images/homepage/about.jpg" },
                                { name: "Sarah Williams", role: "Head of Content", image: "/images/homepage/about.jpg" },
                                { name: "Michael Chen", role: "Lead Instructor", image: "/images/homepage/about.jpg" },
                            ].map((member, index) => (
                                <div key={index} className="group text-center">
                                    <div className="w-48 h-48 mx-auto rounded-full mb-6 overflow-hidden relative shadow-lg group-hover:scale-105 transition-transform duration-300 bg-gray-200">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                    <p className="text-blue-600 font-medium">{member.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA SECTION */}
                <section className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50 text-center px-6 border-t border-blue-100">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Ready to Start Your Learning Journey?</h2>
                        <p className="text-gray-600 text-lg mb-10">
                            Join thousands of students who are already learning and growing with ClassesCore.
                        </p>
                        <button className="px-8 py-4 bg-blue-600 text-white rounded-xl text-lg font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 flex items-center gap-2 mx-auto">
                            Explore Courses <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
