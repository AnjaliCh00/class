"use client";

import Image from "next/image";
import { useState } from "react";
import {
  PlayCircle,
  BookOpen,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  X,
  Video,
  Layers,
  Lock
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white font-sans text-gray-900">

        {/* HERO SECTION */}
        <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50 px-6 py-20">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

            {/* LEFT CONTENT */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 text-blue-700 text-sm font-medium border border-blue-200">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                New Courses Available
              </div>

              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight text-gray-900">
                Learn Anytime, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  Anywhere
                </span>
              </h1>

              <p className="text-gray-600 text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Upgrade your skills with high-quality recorded courses.
                Access lessons, track your progress, and learn at your own pace with our expert-led platform.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => setOpen(true)}
                  className="px-8 py-4 bg-blue-600 text-white rounded-xl text-lg font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Start Learning <ArrowRight className="w-5 h-5" />
                </button>

                <button className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-xl text-lg font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 flex items-center justify-center gap-2">
                  <PlayCircle className="w-5 h-5" /> Explore Courses
                </button>
              </div>

              <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-gray-500 text-sm font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" /> <span>Lifetime Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" /> <span>Expert Instructors</span>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="hidden lg:block relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-2xl opacity-20 animate-pulse"></div>
              <img
                src="/images/homepage/mainsection.jpg"
                alt="Learning Illustration"
                className="relative w-full max-w-lg mx-auto rounded-2xl shadow-2xl border border-white/20 transform hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
              <p className="text-gray-600 text-lg">We provide the best learning experience with top-notch features designed for your success.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="group p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Video className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">HD Recorded Videos</h3>
                <p className="text-gray-600 leading-relaxed">
                  Enjoy smooth and high-quality lessons optimized with HLS streaming for the best viewing experience.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300">
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Layers className="w-7 h-7 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Structured Courses</h3>
                <p className="text-gray-600 leading-relaxed">
                  Follow step-by-step modules designed to improve your skills fast with a clear learning path.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300">
                <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Lock className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Access</h3>
                <p className="text-gray-600 leading-relaxed">
                  Only paid users can access lessons, protected with secure HLS URLs and advanced encryption.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COURSES SECTION */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Popular Courses</h2>
                <p className="text-gray-600 text-lg">
                  Choose from a wide range of high-quality courses designed to upgrade your skills.
                </p>
              </div>
              <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2 group">
                View All Courses <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Full Stack Development", desc: "Learn frontend, backend, databases, and deployments step-by-step.", image: "/images/homepage/mainsection.jpg" },
                { title: "Graphic Design Mastery", desc: "Master Photoshop, Illustrator, and modern design principles.", image: "/images/homepage/mainsection.jpg" },
                { title: "Python for Beginners", desc: "Learn Python basics, logic building, and real projects.", image: "/images/homepage/mainsection.jpg" },

              ].map((course, index) => (
                <div key={index} className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 flex flex-col">
                  <div className="h-48 relative overflow-hidden bg-gray-100">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/40 transition-colors"></div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{course.title}</h3>
                    <p className="text-gray-600 text-sm mb-6 flex-1">{course.desc}</p>
                    <button className="w-full py-3 bg-gray-50 text-gray-900 font-medium rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300">
                      Enroll Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="absolute -inset-4 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
                <div className="relative w-full aspect-square bg-gray-100 rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/homepage/mainsection.jpg"
                    alt="About Our Learning Platform"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">About Our Learning Platform</h2>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  We are dedicated to providing high-quality online education with
                  structured courses, expert instructors, and an easy-to-use platform
                  designed for all learners — from beginners to professionals.
                </p>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  Our goal is to make learning accessible, flexible, and impactful.
                  With recorded HD lessons, modern tools, and hands-on projects,
                  you can upskill at your own pace.
                </p>

                <ul className="space-y-4">
                  {[
                    "High-quality recorded content",
                    "Easy-to-follow course structure",
                    "Lifetime access to purchased courses",
                    "Learn anytime, anywhere"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="py-24 bg-gray-50" id="contact">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
              <p className="text-gray-600 text-lg">
                Have questions? Feel free to reach out. We will get back to you shortly.
              </p>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-medium text-gray-700">Message</label>
                  <textarea
                    placeholder="How can we help you?"
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all h-40 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto md:col-span-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* SIGNUP POPUP */}
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md relative animate-in zoom-in-95 duration-200">
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Create Account</h2>
                <p className="text-gray-500">Join our community and start learning today.</p>
              </div>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />

                <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                  Sign Up
                </button>
              </form>

              <p className="text-center mt-6 text-gray-500 text-sm">
                Already have an account? <a href="#" className="text-blue-600 font-semibold hover:underline">Log in</a>
              </p>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
