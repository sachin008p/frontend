import CourseCard from "../components/CourseCard";

export default function Courses() {

  // 🔹 Course data
  const courseData = [
    {
      title: "React Basics",
      level: "Beginner",
      desc: "Learn React fundamentals and component-based architecture.",
    },
    {
      title: "Tailwind Pro Design",
      level: "Intermediate",
      desc: "Master Tailwind for beautiful responsive designs.",
    },
    {
      title: "JavaScript Mastery",
      level: "Advanced",
      desc: "Write clean, modern ES6+ JavaScript like a pro.",
    },
  ];

  // 🔹 Additional function
  const handleCourseClick = (title) => {
    alert(`You selected ${title}`);
  };

  return (
    <section className="py-20 px-4 sm:px-8 bg-orange-400">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-black-800">
        Our Featured Courses
      </h2>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {courseData.map((course, i) => (
          <CourseCard
            key={i}
            {...course}
            onClick={() => handleCourseClick(course.title)}
          />
        ))}
      </div>
    </section>
  );
}
