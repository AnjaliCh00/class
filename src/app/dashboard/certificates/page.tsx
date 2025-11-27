"use client";
import { Award, Download, Share2 } from "lucide-react";

export default function CertificatesPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Certificates</h1>
                <p className="text-gray-500 mt-1">View and download your earned certificates</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:g rid-cols-2 gap-4 mb-8">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-2xl text-white">
                    <Award size={32} className="mb-3" />
                    <p className="text-blue-100 text-sm font-medium mb-1">Total Certificates</p>
                    <h3 className="text-4xl font-bold">3</h3>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-teal-600 p-6 rounded-2xl text-white">
                    <Award size={32} className="mb-3" />
                    <p className="text-green-100 text-sm font-medium mb-1">Courses Completed</p>
                    <h3 className="text-4xl font-bold">3/8</h3>
                </div>
            </div>

            {/* Certificates Grid */}
            <div className="space-y-6">
                <h2 className="text-lg font-bold text-gray-900">Your Certificates</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { course: "Full Stack Development", date: "Nov 15, 2024", id: "CERT-2024-001" },
                        { course: "React Advanced Patterns", date: "Oct 28, 2024", id: "CERT-2024-002" },
                        { course: "JavaScript Fundamentals", date: "Oct 10, 2024", id: "CERT-2024-003" },
                    ].map((cert, index) => (
                        <div key={index} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all group">
                            {/* Certificate Preview */}
                            <div className="h-48 bg-gradient-to-br from-blue-50 to-purple-50 p-6 flex flex-col justify-between border-b-4 border-blue-600">
                                <div className="flex justify-between items-start">
                                    <Award size={32} className="text-blue-600" />
                                    <span className="text-xs font-mono text-gray-500">{cert.id}</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">{cert.course}</h3>
                                    <p className="text-sm text-gray-600 mt-1">ClassesCore</p>
                                </div>
                            </div>

                            {/* Certificate Info */}
                            <div className="p-6">
                                <p className="text-sm text-gray-500 mb-4">Issued on {cert.date}</p>
                                <div className="flex gap-2">
                                    <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm">
                                        <Download size={16} />
                                        Download
                                    </button>
                                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                                        <Share2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* In Progress */}
            <div className="mt-12">
                <h2 className="text-lg font-bold text-gray-900 mb-6">In Progress</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                        { course: "UI/UX Design", progress: 75 },
                        { course: "Python for Data Science", progress: 45 },
                    ].map((course, index) => (
                        <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-3">{course.course}</h3>
                            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                                <span>Course Progress</span>
                                <span>{course.progress}%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-600 rounded-full" style={{ width: `${course.progress}%` }}></div>
                            </div>
                            <p className="text-sm text-gray-500 mt-3">Complete the course to earn your certificate</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
