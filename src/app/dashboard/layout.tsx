"use client";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
    LayoutDashboard,
    BookOpen,
    Calendar,
    MessageSquare,
    Settings,
    LogOut,
    Menu,
    X,
    Award
} from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const SidebarItem = ({ icon: Icon, label, path }: any) => {
        const isActive = pathname === path;
        return (
            <button
                onClick={() => router.push(path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                        : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                    }`}
            >
                <Icon size={20} />
                <span className="font-medium">{label}</span>
            </button>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-40 bg-white border-r border-gray-100 w-64 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                    } lg:relative lg:translate-x-0`}
            >
                <div className="h-full flex flex-col p-6">
                    {/* Mobile Close Button */}
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="lg:hidden absolute top-4 right-4 p-2 text-gray-500"
                    >
                        <X size={24} />
                    </button>

                    {/* Sidebar Navigation */}
                    <div className="space-y-2 flex-1">
                        <div className="mb-8 px-2">
                            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">ClassesCore</h2>
                        </div>

                        <SidebarItem icon={LayoutDashboard} label="Dashboard" path="/dashboard" />
                        <SidebarItem icon={BookOpen} label="My Courses" path="/dashboard/courses" />
                        <SidebarItem icon={Calendar} label="Assignments" path="/dashboard/assignments" />
                        <SidebarItem icon={MessageSquare} label="Quizzes" path="/dashboard/quizzes" />
                        <SidebarItem icon={Award} label="Certificates" path="/dashboard/certificates" />
                    </div>

                    {/* Bottom Actions */}
                    <div className="mt-auto pt-8 border-t border-gray-100 space-y-2">
                        <SidebarItem icon={Settings} label="Settings" path="/dashboard/settings" />
                        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors">
                            <LogOut size={20} />
                            <span className="font-medium">Log Out</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0 overflow-auto">
                {/* Mobile Header */}
                <div className="lg:hidden bg-white border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-30">
                    <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-gray-600">
                        <Menu size={24} />
                    </button>
                    <span className="font-bold text-gray-900">Dashboard</span>
                    <div className="w-10"></div>
                </div>

                {children}
            </main>
        </div>
    );
}
