"use client";
import { Calendar, Clock, CheckCircle2 } from "lucide-react";

export default function AssignmentsPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Assignments</h1>
                <p className="text-gray-500 mt-1">Track and submit your course assignments</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pending Assignments */}
                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-gray-900">Pending</h2>
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h3 className="font-bold text-gray-900">Assignment {item}</h3>
                                    <p className="text-sm text-gray-500 mt-1">React Advanced Patterns</p>
                                </div>
                                <span className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full">Pending</span>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Complete the project using hooks and context API</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                    <Calendar size={16} />
                                    <span>Due: Nov 30</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock size={16} />
                                    <span>5 days left</span>
                                </div>
                            </div>
                            <button className="w-full mt-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                                Start Assignment
                            </button>
                        </div>
                    ))}
                </div>

                {/* Completed Assignments */}
                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-gray-900">Completed</h2>
                    {[1, 2].map((item) => (
                        <div key={item} className="bg-white p-6 rounded-2xl border border-gray-100">
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h3 className="font-bold text-gray-900">Assignment {item}</h3>
                                    <p className="text-sm text-gray-500 mt-1">JavaScript Fundamentals</p>
                                </div>
                                <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1">
                                    <CheckCircle2 size={14} /> Completed
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Build a calculator using vanilla JavaScript</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                    <span>Score: <strong className="text-green-600">95/100</strong></span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
