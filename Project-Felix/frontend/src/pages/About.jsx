import React from "react";

export default function About() {
  return (
    <>
      {/* About Section */}
      <section className="bg-gradient-to-r from-blue-50 to-white py-24 text-center">
        <h2 className="text-4xl font-bold mb-8 text-blue-800">About Learnify</h2>
        <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed text-lg mb-6">
          Learnify is a modern platform built for students and developers who
          want to master frontend development quickly. We focus on practical,
          real-world examples so you learn by building.
        </p>

        {/* Stats / Highlights */}
        <div className="flex justify-center flex-wrap gap-6 mt-10">
          <div className="bg-white shadow-lg rounded-xl p-6 w-60 hover:scale-105 transition">
            <h3 className="text-2xl font-semibold text-blue-700 mb-2">5000+</h3>
            <p className="text-gray-600">Active Learners</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 w-60 hover:scale-105 transition">
            <h3 className="text-2xl font-semibold text-blue-700 mb-2">20+</h3>
            <p className="text-gray-600">Courses</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 w-60 hover:scale-105 transition">
            <h3 className="text-2xl font-semibold text-blue-700 mb-2">4.9★</h3>
            <p className="text-gray-600">User Rating</p>
          </div>
        </div>
      </section>

      {/* ⭐ Testimonial Section */}
      <section className="py-20 bg-blue-700 text-white text-center px-6">
        <h2 className="text-3xl font-bold mb-8">What Our Learners Say</h2>
        <div className="max-w-4xl mx-auto bg-white/10 rounded-2xl p-8 shadow-lg backdrop-blur-md">
          <p className="text-xl italic mb-6">
            “Learnify helped me move from a beginner to building real-world projects.
            The React and Tailwind courses are amazing and easy to follow!”
          </p>
          <h4 className="font-semibold text-lg">– Sachin Kadam </h4>
          <p className="text-blue-200">Frontend Developer at TechNova</p>
        </div>

        {/* Optional: Add multiple testimonials later */}
        {/* <div> Add carousel or multiple cards here </div> */}
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-white border-t border-blue-100 text-blue-700">
        © {new Date().getFullYear()} Learnify. All rights reserved.
      </footer>
    </>
  );
}
