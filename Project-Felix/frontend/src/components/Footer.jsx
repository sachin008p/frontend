import React from "react";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-12 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-left">

        {/* Brand / Logo */}
        <div>
          <h2 className="text-2xl font-extrabold text-blue-300 mb-3">Learnify</h2>
          <p className="text-blue-200 text-sm leading-relaxed">
            Empowering learners to build real-world skills through practical coding courses.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-blue-200 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-blue-400 transition">Home</a></li>
            <li><a href="/courses" className="hover:text-blue-400 transition">Courses</a></li>
            <li><a href="/about" className="hover:text-blue-400 transition">About</a></li>
            <li><a href="#contact" className="hover:text-blue-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold text-blue-200 mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-400 transition">Blog</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">FAQ</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-400 transition">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3 className="text-lg font-semibold text-blue-200 mb-3">Connect</h3>
          <p className="text-sm text-blue-200 mb-2">Email: info@learnify.com</p>
          <div className="flex gap-4 justify-start mt-4">
            <a href="#" className="hover:text-blue-400 transition"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#" className="hover:text-blue-400 transition"><i className="fa-brands fa-twitter"></i></a>
            <a href="#" className="hover:text-blue-400 transition"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="hover:text-blue-400 transition"><i className="fa-brands fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-blue-800 mt-10"></div>

      {/* Bottom Line */}
      <div className="text-center text-sm text-blue-300 mt-6">
        © {new Date().getFullYear()} <span className="font-semibold text-white">Learnify</span> — Built with ❤️ using React + Tailwind CSS
      </div>
    </footer>
  );
}
