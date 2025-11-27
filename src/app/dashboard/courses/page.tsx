"use client";
import { useRouter } from "next/navigation";

export default function CoursesPage() {
    const router = useRouter();

    const courses = [
        { id: 1, title: "Full Stack Development", category: "Web Development", image: "/images/homepage/about.jpg", videoUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).mp4", hlsUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).m3u8" },
        { id: 2, title: "React Advanced Patterns", category: "Web Development", image: "/images/homepage/about.jpg", videoUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).mp4", hlsUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).m3u8" },
        { id: 3, title: "UI/UX Design Mastery", category: "Design", image: "/images/homepage/about.jpg", videoUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).mp4", hlsUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).m3u8" },
        { id: 4, title: "Python for Data Science", category: "Programming", image: "/images/homepage/about.jpg", videoUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).mp4", hlsUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).m3u8" },
        { id: 5, title: "Digital Marketing", category: "Marketing", image: "/images/homepage/about.jpg", videoUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).mp4", hlsUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).m3u8" },
        { id: 6, title: "Mobile App Development", category: "Mobile", image: "/images/homepage/about.jpg", videoUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).mp4", hlsUrl: "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).m3u8" },
    ];

    const handleContinueLearning = (course: typeof courses[0]) => {
        let url = `/dashboard/video?video=${encodeURIComponent(course.videoUrl)}&title=${encodeURIComponent(course.title)}`;
        if (course.hlsUrl) {
            url += `&hls=${encodeURIComponent(course.hlsUrl)}`;
        }
        router.push(url);
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Courses</h1>
                <p className="text-gray-500 mt-1">Browse and manage your enrolled courses</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                    <div key={course.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                        <div className="h-40 bg-gray-100 relative overflow-hidden">
                            <img
                                src={course.image}
                                alt={course.title}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                        <div className="p-6">
                            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">{course.category}</span>
                            <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">{course.title}</h3>
                            <p className="text-sm text-gray-500 mb-4">Learn the fundamentals and advanced concepts</p>
                            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                                <span>Progress</span>
                                <span>75%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-600 rounded-full" style={{ width: "75%" }}></div>
                            </div>
                            <button
                                onClick={() => handleContinueLearning(course)}
                                className="w-full mt-4 py-2 sm:py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm sm:text-base"
                            >
                                Continue Learning
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
