export default function Hero() {
  return (
    <section className="relative flex flex-col justify-center items-center text-center h-screen bg-gradient-to-r from-blue-700 via-blue-500 to-indigo-600 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/white-wall-3.png')] opacity-10"></div>
      <div className="absolute bottom-0 w-full h-24 bg-white rounded-t-[60%] shadow-inner"></div>
     
      <div className="z-10">
        
        <h2 className="text-6xl font-extrabold mb-4 drop-shadow-lg animate-bounce">
          Learnify Academy 💻
        </h2>
        <p className="text-xl text-blue-100 max-w-2xl mb-8 mx-auto">
          Build your career with hands-on learning in React, Tailwind CSS, and modern web skills.
        </p>
        <button className="bg-white text-blue-700 px-10 py-3 rounded-full font-semibold shadow-xl hover:bg-blue-100 hover:scale-105 transition-transform">
          Get Started →
        </button>
      </div>
    </section>
  );
}
