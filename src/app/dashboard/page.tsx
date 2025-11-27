"use client";
import { useState, useEffect } from "react";
import {
    Bell,
    Search,
    PlayCircle,
    Clock,
    Award,
    CheckCircle2,
    BookOpen,
    Calendar
} from "lucide-react";

export default function Dashboard() {
    const [user, setUser] = useState({ name: "Student" });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        Hello, {user.name}! 👋
                    </h1>
                    <p className="text-gray-500 mt-1">Let's learn something new today.</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative hidden sm:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                        />
                    </div>
                    <button className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 relative">
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
                {[
                    { label: "Enrolled Courses", value: "4", icon: BookOpen, color: "blue" },
                    { label: "Hours Learned", value: "12.5", icon: Clock, color: "purple" },
                    { label: "Completed", value: "2", icon: CheckCircle2, color: "green" },
                    { label: "Certificates", value: "1", icon: Award, color: "orange" },
                ].map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 bg-${stat.color}-50 text-${stat.color}-600 rounded-xl`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Content Area */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Main Course List */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-900">In Progress</h2>
                        <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
                    </div>

                    {/* Course Card */}
                    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 group hover:border-blue-200 transition-all">
                        <div className="w-full sm:w-48 h-32 bg-gray-200 rounded-xl flex-shrink-0 overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600"></div>
                            <div className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                                <PlayCircle size={40} />
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">Web Development</span>
                                    <span className="text-xs text-gray-500">2h 15m left</span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                                    Advanced React Patterns
                                </h3>
                                <p className="text-sm text-gray-500 line-clamp-2">
                                    Master advanced React concepts including Higher Order Components and Custom Hooks.
                                </p>
                            </div>
                            <div className="mt-4">
                                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                                    <span>Progress</span>
                                    <span>75%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-600 rounded-full" style={{ width: "75%" }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Course Card 2 */}
                    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 group hover:border-blue-200 transition-all">
                        <div className="w-full sm:w-48 h-32 bg-gray-200 rounded-xl flex-shrink-0 overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600"></div>
                            <div className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                                <PlayCircle size={40} />
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">Design</span>
                                    <span className="text-xs text-gray-500">4h 30m left</span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors">
                                    UI/UX Design Fundamentals
                                </h3>
                                <p className="text-sm text-gray-500 line-clamp-2">
                                    Learn the basics of user interface and user experience design using Figma.
                                </p>
                            </div>
                            <div className="mt-4">
                                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                                    <span>Progress</span>
                                    <span>30%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-600 rounded-full" style={{ width: "30%" }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar Content */}
                <div className="space-y-6">
                    {/* Schedule */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Calendar size={20} className="text-blue-600" /> Today's Schedule
                        </h3>
                        <div className="space-y-4">
                            <div className="flex gap-4 items-start">
                                <div className="bg-blue-50 text-blue-600 rounded-lg p-2 text-center min-w-[60px]">
                                    <span className="block text-xs font-bold uppercase">10:00</span>
                                    <span className="block text-sm font-bold">AM</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">JavaScript Algorithms</h4>
                                    <p className="text-xs text-gray-500 mt-1">Live Session • 90 min</p>
                                    <button className="text-xs text-white bg-blue-600 px-3 py-1.5 rounded-lg font-medium mt-2 hover:bg-blue-700 transition-colors">
                                        Join Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
