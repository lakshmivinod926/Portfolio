


export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-gray-50 px-6 md:px-16 py-24"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-purple-700 font-semibold uppercase tracking-widest">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            About Me
          </h2>

          <div className="w-20 h-1 bg-purple-700 mx-auto mt-5 rounded-full">
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* About Description */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">

            <h3 className="text-2xl font-bold text-gray-900 mb-5">
              Who I Am
            </h3>

            <p className="text-gray-600 leading-8 text-justify">
              I am a Computer Science graduate and aspiring
              Python Full Stack Developer with an interest
              in building efficient and user-friendly web
              applications.

              I have knowledge of Python, Django, HTML, CSS,
              JavaScript, SQL, Bootstrap Next.js, React.js and Tailwind CSS

              I enjoy developing both frontend and backend
              functionalities, working with databases and
              creating practical solutions through technology.

              I am eager to enhance my technical knowledge,
              learn new technologies and contribute to
              real-world software development projects.
            </p>

          </div>

          {/* Professional Details */}
          <div className="space-y-6">

            <h3 className="text-2xl font-bold text-gray-900">
              What I Do
            </h3>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h4 className="text-lg font-semibold text-purple-700">
                Frontend Development
              </h4>
              <p className="text-gray-600 mt-2 leading-7">
                Creating responsive and user-friendly interfaces
                using HTML, CSS, JavaScript, Bootstrap and React.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h4 className="text-lg font-semibold text-purple-700">
                Backend Development
              </h4>
              <p className="text-gray-600 mt-2 leading-7">
                Developing backend applications and functionalities
                using Python and Django.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h4 className="text-lg font-semibold text-purple-700">
                Database Management
              </h4>
              <p className="text-gray-600 mt-2 leading-7">
                Working with SQL databases, data management
                and backend integration.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

