export default function CourseCard({ title, level, desc }) {
  return (
    <div className="group bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:border-blue-500 hover:shadow-2xl transition-all duration-300">
      <h3 className="text-2xl font-semibold mb-2 text-blue-700 group-hover:text-blue-600">
        {title}
      </h3>
      <p className="text-sm text-blue-500 mb-3 font-medium uppercase">
        {level}
      </p>
      <p className="text-gray-600 mb-6">{desc}</p>
      <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 group-hover:scale-105 transition-all">
        Enroll Now
      </button>
    </div>
  );
}
