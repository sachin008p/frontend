import { useState } from "react";

export default function CourseCard({ title, level, desc, image }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! You enrolled in ${title}.`);
    setShowForm(false);
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="relative">
      {/* Course Card */}
      <div className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:border-blue-500 hover:shadow-2xl transition-all duration-300">
        
        {/* 🖼️ Course Image */}
        <img height={192} width={384}
          src={image}
          alt={title}
          className="w-full h-80 object-cover"
          //
          src= "https://static.vecteezy.com/system/resources/previews/000/444/997/original/e-learning-icons-flat-vector.jpg"
          // alt={title}
          // className="w-full h-48 object-cover"
        />

        {/* Card Content */}
        <div className="p-6">
          <h3 className="text-2xl font-semibold mb-2 text-blue-700 group-hover:text-blue-600">
            {title}
          </h3>
          <p className="text-sm text-blue-500 mb-3 font-medium uppercase">
            {level}
          </p>
          <p className="text-gray-600 mb-6">{desc}</p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 group-hover:scale-105 transition-all"
          >
            Enroll Now
          </button>
        </div>
      </div>

      {/* Popup Form (Modal) */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-80 relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-2 right-3 text-gray-500 hover:text-red-500"
            >
              ✕
            </button>
            <h2 className="text-xl font-semibold mb-4 text-blue-700">
              Enroll in {title}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
