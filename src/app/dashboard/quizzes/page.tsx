"use client";
import { PlayCircle, CheckCircle2, Clock } from "lucide-react";

export default function QuizzesPage() {
    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Quizzes</h1>
                <p className="text-gray-500 mt-1">Test your knowledge and track your progress</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-gray-100">
                    <p className="text-sm text-gray-500 font-medium mb-1">Total Quizzes</p>
                    <h3 className="text-3xl font-bold text-gray-900">12</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100">
                    <p className="text-sm text-gray-500 font-medium mb-1">Completed</p>
                    <h3 className="text-3xl font-bold text-green-600">8</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100">
                    <p className="text-sm text-gray-500 font-medium mb-1">Average Score</p>
                    <h3 className="text-3xl font-bold text-blue-600">87%</h3>
                </div>
            </div>

            {/* Available Quizzes */}
            <div className="space-y-6">
                <h2 className="text-lg font-bold text-gray-900">Available Quizzes</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        { title: "React Basics Quiz", questions: 10, duration: "15 min", status: "available" },
                        { title: "JavaScript ES6 Quiz", questions: 15, duration: "20 min", status: "available" },
                        { title: "CSS Flexbox Quiz", questions: 12, duration: "18 min", status: "completed", score: 92 },
                        { title: "HTML5 Fundamentals", questions: 8, duration: "10 min", status: "completed", score: 85 },
                    ].map((quiz, index) => (
                        <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">{quiz.title}</h3>
                                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                        <span>{quiz.questions} questions</span>
                                        <span className="flex items-center gap-1">
                                            <Clock size={14} />
                                            {quiz.duration}
                                        </span>
                                    </div>
                                </div>
                                {quiz.status === "completed" ? (
                                    <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full flex items-center gap-1">
                                        <CheckCircle2 size={14} /> {quiz.score}%
                                    </span>
                                ) : (
                                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">New</span>
                                )}
                            </div>

                            {quiz.status === "available" ? (
                                <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                                    <PlayCircle size={18} />
                                    Start Quiz
                                </button>
                            ) : (
                                <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors">
                                    Retake Quiz
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
