"use client";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect, Suspense } from "react";
import {
    Play,
    Pause,
    Volume2,
    VolumeX,
    Maximize,
    Minimize,
    Settings,
    X,
    SkipBack,
    SkipForward,
    ArrowLeft,
} from "lucide-react";
import type Hls from "hls.js";

function VideoPlayerContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const mp4Url = searchParams.get("video") || "https://classescor-mg.s3.ap-south-1.amazonaws.com/Paul+McCartney%2C+Eric+Clapton+-+Something+(Live)+-+GeorgeHarrisonVEVO+(1080p%2C+h264).mp4";
    const hlsUrl = searchParams.get("hls");
    const title = searchParams.get("title") || "Course Video";

    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [playbackRate, setPlaybackRate] = useState(1);
    const [quality, setQuality] = useState("auto");
    const [showControls, setShowControls] = useState(true);
    const containerRef = useRef<HTMLDivElement>(null);
    const controlsTimeoutRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        let hls: Hls | null = null;

        const updateTime = () => setCurrentTime(video.currentTime);
        const updateDuration = () => setDuration(video.duration);

        const playHls = async (url: string) => {
            try {
                const HlsModule = (await import("hls.js")).default;
                if (HlsModule.isSupported()) {
                    hls = new HlsModule();
                    hls.loadSource(url);
                    hls.attachMedia(video);
                    hls.on(HlsModule.Events.MANIFEST_PARSED, () => {
                        // Ready to play
                    });
                    hls.on(HlsModule.Events.ERROR, (event, data) => {
                        if (data.fatal) {
                            console.warn("HLS fatal error, falling back to MP4:", data);
                            hls?.destroy();
                            video.src = mp4Url;
                        }
                    });
                } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
                    video.src = url;
                    // Native HLS error handling is limited, usually handled by 'error' event on video
                } else {
                    // HLS not supported, fallback
                    video.src = mp4Url;
                }
            } catch (error) {
                console.error("Error initializing HLS:", error);
                video.src = mp4Url;
            }
        };

        if (hlsUrl) {
            playHls(hlsUrl);
        } else if (mp4Url.includes(".m3u8")) {
            playHls(mp4Url);
        } else {
            video.src = mp4Url;
        }

        const handleError = () => {
            // If video element errors out (e.g. native HLS fails), fallback to MP4 if we were trying HLS
            if (video.src === hlsUrl || (hlsUrl && video.currentSrc === hlsUrl)) {
                console.warn("Video element error, falling back to MP4");
                video.src = mp4Url;
            }
        };

        video.addEventListener("timeupdate", updateTime);
        video.addEventListener("loadedmetadata", updateDuration);
        video.addEventListener("error", handleError);

        return () => {
            video.removeEventListener("timeupdate", updateTime);
            video.removeEventListener("loadedmetadata", updateDuration);
            video.removeEventListener("error", handleError);
            if (hls) {
                hls.destroy();
            }
        };
    }, [hlsUrl, mp4Url]);

    const togglePlay = () => {
        const video = videoRef.current;
        if (!video) return;
        if (isPlaying) {
            video.pause();
        } else {
            video.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const video = videoRef.current;
        if (!video) return;
        const newTime = parseFloat(e.target.value);
        video.currentTime = newTime;
        setCurrentTime(newTime);
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const video = videoRef.current;
        if (!video) return;
        const newVolume = parseFloat(e.target.value);
        video.volume = newVolume;
        setVolume(newVolume);
        setIsMuted(newVolume === 0);
    };

    const toggleMute = () => {
        const video = videoRef.current;
        if (!video) return;
        video.muted = !isMuted;
        setIsMuted(!isMuted);
    };

    const toggleFullscreen = () => {
        const container = containerRef.current;
        if (!container) return;
        if (!isFullscreen) {
            if (container.requestFullscreen) {
                container.requestFullscreen();
            } else if ((container as any).webkitRequestFullscreen) {
                (container as any).webkitRequestFullscreen();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if ((document as any).webkitExitFullscreen) {
                (document as any).webkitExitFullscreen();
            }
        }
        setIsFullscreen(!isFullscreen);
    };

    const changePlaybackRate = (rate: number) => {
        const video = videoRef.current;
        if (!video) return;
        video.playbackRate = rate;
        setPlaybackRate(rate);
        setShowSettings(false);
    };

    const changeQuality = (newQuality: string) => {
        setQuality(newQuality);
        setShowSettings(false);
    };

    const skip = (seconds: number) => {
        const video = videoRef.current;
        if (!video) return;
        video.currentTime += seconds;
    };

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    };

    const handleMouseMove = () => {
        setShowControls(true);
        if (controlsTimeoutRef.current) {
            clearTimeout(controlsTimeoutRef.current);
        }
        controlsTimeoutRef.current = setTimeout(() => {
            if (isPlaying) setShowControls(false);
        }, 3000) as unknown as number;
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center">
            <div className="w-full h-screen max-w-7xl mx-auto p-4 flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleBack}
                            className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                            title="Back to courses"
                        >
                            <ArrowLeft size={24} />
                        </button>
                        <h2 className="text-white text-xl font-bold">{title}</h2>
                    </div>
                    <button
                        onClick={handleBack}
                        className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Video Container */}
                <div
                    ref={containerRef}
                    className="relative flex-1 bg-black rounded-lg overflow-hidden"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => isPlaying && setShowControls(false)}
                >
                    <video
                        ref={videoRef}
                        className="w-full h-full object-contain"
                    />

                    {/* Controls Overlay */}
                    <div
                        className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity duration-300 ${showControls ? "opacity-100" : "opacity-0"}`}
                    >
                        {/* Progress Bar */}
                        <input
                            type="range"
                            min="0"
                            max={duration || 0}
                            value={currentTime}
                            onChange={handleSeek}
                            className="w-full h-1 mb-4 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />

                        <div className="flex items-center justify-between gap-4">
                            {/* Left Controls */}
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={togglePlay}
                                    className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                >
                                    {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                                </button>

                                <button
                                    onClick={() => skip(-10)}
                                    className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                >
                                    <SkipBack size={20} />
                                </button>

                                <button
                                    onClick={() => skip(10)}
                                    className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                >
                                    <SkipForward size={20} />
                                </button>

                                <div className="flex items-center gap-2 group">
                                    <button
                                        onClick={toggleMute}
                                        className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                    >
                                        {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                                    </button>
                                    <input
                                        type="range"
                                        min="0"
                                        max="1"
                                        step="0.1"
                                        value={isMuted ? 0 : volume}
                                        onChange={handleVolumeChange}
                                        className="w-0 group-hover:w-20 transition-all h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                    />
                                </div>

                                <span className="text-white text-sm">
                                    {formatTime(currentTime)} / {formatTime(duration)}
                                </span>
                            </div>

                            {/* Right Controls */}
                            <div className="flex items-center gap-3">
                                {/* Settings */}
                                <div className="relative">
                                    <button
                                        onClick={() => setShowSettings(!showSettings)}
                                        className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                    >
                                        <Settings size={20} />
                                    </button>

                                    {showSettings && (
                                        <div className="absolute bottom-full right-0 mb-2 bg-gray-900 rounded-lg p-2 min-w-[180px] shadow-xl">
                                            {/* Settings Header with Back Button */}
                                            <div className="flex items-center gap-2 mb-3 px-2 pb-2 border-b border-gray-700">
                                                <button
                                                    onClick={() => setShowSettings(false)}
                                                    className="p-1 hover:bg-gray-800 rounded transition-colors cursor-pointer"
                                                    title="Back"
                                                >
                                                    <ArrowLeft size={18} className="text-gray-400" />
                                                </button>
                                                <span className="text-white text-sm font-semibold">Settings</span>
                                            </div>

                                            <div className="text-white text-sm font-semibold mb-2 px-2">Playback Speed</div>
                                            {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => (
                                                <button
                                                    key={rate}
                                                    onClick={() => changePlaybackRate(rate)}
                                                    className={`w-full text-left px-3 py-2 text-sm rounded transition-colors cursor-pointer ${playbackRate === rate ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-800"}`}
                                                >
                                                    {rate}x {rate === 1 && "(Normal)"}
                                                </button>
                                            ))}

                                            <div className="text-white text-sm font-semibold mt-3 mb-2 px-2">Quality</div>
                                            {["Auto", "1080p", "720p", "480p", "360p"].map((q) => (
                                                <button
                                                    key={q}
                                                    onClick={() => changeQuality(q.toLowerCase())}
                                                    className={`w-full text-left px-3 py-2 text-sm rounded transition-colors cursor-pointer ${quality === q.toLowerCase() ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-800"}`}
                                                >
                                                    {q}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <button
                                    onClick={toggleFullscreen}
                                    className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                                >
                                    {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Center Play Button (when paused) */}
                    {!isPlaying && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <button
                                onClick={togglePlay}
                                className="p-6 bg-blue-600 rounded-full text-white hover:bg-blue-700 transition-all transform hover:scale-110 cursor-pointer"
                            >
                                <Play size={48} fill="white" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function VideoPlayerPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>}>
            <VideoPlayerContent />
        </Suspense>
    );
}
