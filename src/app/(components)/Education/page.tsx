



export default function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-gray-50 px-5 sm:px-10 py-24"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-purple-700 text-center mb-4">
          My Education
        </h2>

        <p className="text-center text-gray-600 mb-12">
          My academic background and professional training.
        </p>

        <div className="space-y-8">

          {/* BTech */}
          <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-purple-600">
            <h3 className="text-2xl font-bold text-gray-800">
              B.Tech - Computer Science and Engineering
            </h3>

            <p className="text-purple-700 font-semibold mt-3">
              VISAT Engineering College
            </p>

            <p className="text-gray-600 mt-3">
              Graduated
            </p>

            <p className="text-gray-600 mt-3 leading-7">
              Completed Bachelor of Technology in Computer
              Science and Engineering with a foundation in
              programming, databases, software development
              and computer science concepts.
            </p>
          </div>

          {/* Python Django */}
          <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-purple-600">
            <h3 className="text-2xl font-bold text-gray-800">
              Python Django Full Stack Development
            </h3>

            <p className="text-purple-700 font-semibold mt-3">
              Zoople Technologies
            </p>

            <p className="text-gray-600 mt-3">
              Professional Training
            </p>

            <p className="text-gray-600 mt-3 leading-7">
              Learning Python, Django, HTML, CSS, JavaScript,
              SQL, Bootstrap and full-stack web development
              concepts through practical projects.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
