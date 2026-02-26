import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-zinc-300/70 backdrop-blur-md shadow-md z-50 border-b border-blue-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link to="/" className="text-2xl font-extrabold text-blue-700 hover:text-blue-500 transition">
          Learnify
        </Link>
        <ul className="flex gap-8 font-medium text-black-700">
          <li>
            <Link to="/" className="hover:text-black-500 hover:scale-105 transition-all duration-300">
              Home
            </Link>
          </li>
          <li>
            <Link to="/courses" className="hover:text-blue-500 hover:scale-105 transition-all duration-300">
              Courses
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-blue-500 hover:scale-105 transition-all duration-300">
              About
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}