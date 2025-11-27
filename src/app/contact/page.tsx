"use client";

import {
    Mail,
    Phone,
    MapPin,
    Send,
    MessageSquare,
    Clock,
    HelpCircle
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function ContactPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-white font-sans text-gray-900">

                {/* HERO SECTION */}
                <section className="relative w-full py-20 px-6 bg-gradient-to-br from-blue-50 via-white to-blue-50 overflow-hidden text-center">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                    <div className="container mx-auto max-w-4xl relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 text-blue-700 text-sm font-medium border border-blue-200 mb-6">
                            <span>We're here to help</span>
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight text-gray-900 mb-6">
                            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Touch</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                            Have questions about our courses or need support? Our team is ready to assist you.
                        </p>
                    </div>
                </section>

                {/* CONTACT CONTENT */}
                <section className="py-16 px-6">
                    <div className="container mx-auto max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                            {/* LEFT COLUMN: Contact Info */}
                            <div className="space-y-10">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
                                    <p className="text-gray-600 text-lg mb-8">
                                        Fill out the form or reach us directly via email or phone. We usually respond within 24 hours.
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    {[
                                        { icon: Mail, title: "Email Us", value: "support@classescore.com", color: "text-blue-600", bg: "bg-blue-100" },
                                        { icon: Phone, title: "Call Us", value: "+1 (555) 123-4567", color: "text-green-600", bg: "bg-green-100" },
                                        { icon: MapPin, title: "Visit Us", value: "123 Education Lane, Tech City, CA", color: "text-purple-600", bg: "bg-purple-100" },
                                        { icon: Clock, title: "Working Hours", value: "Mon - Fri: 9AM - 6PM EST", color: "text-orange-600", bg: "bg-orange-100" },
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                                            <div className={`w-12 h-12 ${item.bg} ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                                                <item.icon size={24} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900">{item.title}</h3>
                                                <p className="text-gray-600 font-medium">{item.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Social Links Placeholder */}
                                <div className="pt-8 border-t border-gray-100">
                                    <h3 className="font-bold text-gray-900 mb-4">Follow Us</h3>
                                    <div className="flex gap-4">
                                        {['Twitter', 'LinkedIn', 'Instagram', 'Facebook'].map((social) => (
                                            <a key={social} href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-blue-600 hover:text-white transition-all">
                                                <span className="sr-only">{social}</span>
                                                <span className="text-xs font-bold">{social[0]}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT COLUMN: Contact Form */}
                            <div className="bg-white p-8 lg:p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700">First Name</label>
                                            <input type="text" placeholder="John" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-700">Last Name</label>
                                            <input type="text" placeholder="Doe" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Email Address</label>
                                        <input type="email" placeholder="john@example.com" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all" />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Subject</label>
                                        <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-600">
                                            <option>General Inquiry</option>
                                            <option>Course Support</option>
                                            <option>Billing Issue</option>
                                            <option>Partnership</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Message</label>
                                        <textarea rows={5} placeholder="How can we help you?" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none"></textarea>
                                    </div>

                                    <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2">
                                        Send Message <Send size={20} />
                                    </button>
                                </form>
                            </div>

                        </div>
                    </div>
                </section>

                {/* FAQ SECTION */}
                <section className="py-24 bg-gray-50 border-t border-gray-100">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-600 rounded-xl mb-4">
                                <HelpCircle size={24} />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
                            <p className="text-gray-600">Find quick answers to common questions.</p>
                        </div>

                        <div className="grid gap-6">
                            {[
                                { q: "How do I access my courses?", a: "Once you enroll, you can access all your courses from your dashboard immediately." },
                                { q: "Can I get a refund?", a: "Yes, we offer a 30-day money-back guarantee if you are not satisfied with the course." },
                                { q: "Do you offer certificates?", a: "Absolutely! You will receive a verified certificate upon completion of any course." },
                                { q: "Is there a mobile app?", a: "We are currently working on it! For now, our website is fully responsive on mobile devices." },
                            ].map((faq, i) => (
                                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                                        <MessageSquare size={18} className="text-blue-500" /> {faq.q}
                                    </h3>
                                    <p className="text-gray-600 ml-7">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </>
    );
}
