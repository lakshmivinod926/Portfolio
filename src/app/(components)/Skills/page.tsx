
const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend Development",
    skills: ["HTML", "CSS", "Bootstrap", "Tailwind CSS", "React.js", "Next.js"],
  },
  {
    title: "Backend Development",
    skills: ["Python", "Django", "REST API"],
  },
  {
    title: "Database & Tools",
    skills: ["MySQL", "PostgreSQL", "Git", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-white px-6 md:px-16 py-24"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-purple-700 font-semibold uppercase tracking-widest">
            My Technical Expertise
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            My Skills
          </h2>
          <div className="w-20 h-1 bg-purple-700 mx-auto mt-5 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-gray-50 p-8 rounded-2xl border border-gray-100
              hover:shadow-lg hover:border-purple-200 transition"
            >
              <h3 className="text-xl font-bold text-purple-700 mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-white border border-purple-200
                    text-gray-700 px-4 py-2 rounded-lg text-sm
                    font-medium hover:bg-purple-700
                    hover:text-white transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
