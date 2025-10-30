import React from "react";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      
      <Navbar />

      <section className="relative flex flex-col justify-center items-center text-center h-[90vh] bg-gradient-to-br from-blue-100 via-white to-blue-50 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-200/40 via-transparent to-blue-50"></div>

        <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-400 mb-4 animate-pulse drop-shadow-md">
          Learn. Build. Grow.
        </h1>
        <p className="text-lg text-blue-700 max-w-2xl mb-8 px-4">
          Unlock your potential with high-quality courses in React, Tailwind CSS, and JavaScript. Learn by doing and build amazing projects.
        </p>
        <a
          href="/courses"
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-blue-400/40 hover:scale-105 transition-all duration-300"
        >
          Start Learning
        </a>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-blue-700 mb-10">Why Choose Learnify?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-blue-50 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Expert Mentors</h3>
              <p className="text-blue-600">Learn from industry professionals with real-world experience.</p>
            </div>
            <div className="p-6 bg-blue-50 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Hands-On Learning</h3>
              <p className="text-blue-600">Work on projects that strengthen your practical knowledge.</p>
            </div>
            <div className="p-6 bg-blue-50 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Career Growth</h3>
              <p className="text-blue-600">Upskill and prepare yourself for your dream tech job.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-gradient-to-t from-blue-50 to-white">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-blue-700 mb-10">Popular Courses</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "React Basics", level: "Beginner", desc: "Start your React journey with fundamentals and components." },
              { title: "Tailwind Mastery", level: "Intermediate", desc: "Design beautiful, responsive UIs using Tailwind CSS." },
              { title: "JavaScript Deep Dive", level: "Advanced", desc: "Master ES6+ concepts and real-world JavaScript coding." },
            ].map((course) => (
              <div
                key={course.title}
                className="p-6 bg-white border border-blue-100 rounded-2xl shadow hover:scale-105 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-blue-700 mb-2">{course.title}</h3>
                <p className="text-blue-600 mb-2">{course.level} Level</p>
                <p className="text-blue-500 text-sm">{course.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
