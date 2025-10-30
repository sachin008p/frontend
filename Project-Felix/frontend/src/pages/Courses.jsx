import CourseCard from "../components/CourseCard";

export default function Courses() {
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

  return (
    <section className="py-24 px-6 bg-gray-50 text-center">
      <h2 className="text-4xl font-bold mb-12 text-blue-700">
        Our Featured Courses
      </h2>
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {courseData.map((course, i) => (
          <CourseCard key={i} {...course} />
        ))}
      </div>
    </section>
  );
}
