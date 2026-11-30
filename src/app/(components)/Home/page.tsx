
import Image from "next/image";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-white flex items-center px-6 md:px-16 lg:px-24 pt-24 pb-16"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div className="order-2 md:order-1">

          <p className="text-purple-700 font-semibold tracking-widest uppercase mb-4">
            Hello, Welcome to my portfolio!
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            I'm 
            <span className="block text-purple-700">
             Lakshmi Vinod
            </span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mt-5">
            Python Full Stack Developer
          </h2>

          <p className="text-gray-600 leading-8 mt-6 max-w-xl">
            A Computer Science graduate passionate about
            building modern, responsive and user-friendly
            web applications using Python, Django and
            frontend technologies.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="#projects"
              className="bg-purple-700 text-white px-7 py-3 rounded-lg
              font-medium hover:bg-purple-800 transition shadow-md"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-purple-700 text-purple-700
              px-7 py-3 rounded-lg font-medium
              hover:bg-purple-50 transition"
            >
              Contact Me
            </a>

          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            {["Python", "Django", "React.js", "Next.js", "SQL", "HTML", "CSS", "Javascript", "Bootstrap", "Tailwind CSS"].map((skill) => (
              <span
                key={skill}
                className="bg-purple-50 text-purple-800
                px-4 py-2 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>

        </div>

        {/* Right Profile Image */}
        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80
            lg:w-95 lg:h-95 rounded-full
            border-4 border-purple-700 p-2 shadow-xl">

            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image
                src="/lakshmiprofpic.jpeg"
                alt="Lakshmi Vinod"
                fill
                priority
                sizes="(max-width: 768px) 256px, 380px"
                className="object-cover"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
