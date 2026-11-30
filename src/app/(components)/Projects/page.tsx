
const projects = [
  {
    number: "01",
    title: "Doctor Appointment Booking System",
    category: "Full Stack Web Application",
    description:
      "A web-based doctor appointment booking application developed to simplify the process of finding doctors and scheduling medical appointments. It provides users with an organized platform to explore available doctors and book appointments conveniently.",

    features: [
      "Browse and view doctor information",
      "Schedule doctor appointments",
      "Manage appointment details",
      "Store and retrieve appointment data",
      "User-friendly interface",
    ],

    contribution:
      "Developed frontend pages and backend functionality using Django. Worked with Django models, views, URL routing and database operations to manage user information and appointment bookings.",

    technologies: [
      "Python",
      "Django",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "SQL",
    ],
  },

  {
    number: "02",
    title: "Villa Visit Scheduling System",
    category: "Full Stack Web Application",
    description:
      "A web application designed to make property exploration and villa visit scheduling easier. Users can browse available villa properties, explore property information and schedule visits based on their preferences.",

    features: [
      "Browse available villa properties",
      "View villa property details",
      "Book property visit dates",
      "Manage visit booking information",
      "Responsive and user-friendly interface",
    ],

    contribution:
      "Worked on frontend development and Django backend functionality. Implemented database operations, Django models, views and URL routing to manage property information and visit bookings.",

    technologies: [
      "Python",
      "Django",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "SQL",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-gray-50 px-6 md:px-16 py-24"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-purple-700 font-semibold uppercase tracking-widest">
            My Work
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            My Projects
          </h2>

          <div className="w-20 h-1 bg-purple-700 mx-auto mt-5 rounded-full" />

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto leading-7">
            Here are some of the web development projects
            I have worked on, showcasing my knowledge of
            frontend development, backend development
            and database integration.
          </p>

        </div>

        {/* Project Cards */}
        <div className="space-y-10">

          {projects.map((project) => (

            <div
              key={project.number}
              className="bg-white rounded-2xl shadow-sm
              border border-gray-100 overflow-hidden
              hover:shadow-xl transition duration-300"
            >

              <div className="p-7 md:p-10">

                {/* Project Header */}
                <div className="flex flex-col sm:flex-row
                  sm:items-center sm:justify-between gap-4 mb-6">

                  <div>
                    <p className="text-purple-700 font-semibold text-sm">
                      PROJECT {project.number}
                    </p>

                    <h3 className="text-2xl md:text-3xl
                      font-bold text-gray-900 mt-2">
                      {project.title}
                    </h3>

                    <p className="text-purple-600 text-sm mt-2">
                      {project.category}
                    </p>
                  </div>

                  <div className="w-14 h-14 rounded-xl
                    bg-purple-100 text-purple-700
                    flex items-center justify-center
                    text-2xl font-bold shrink-0">
                    {project.number}
                  </div>

                </div>

                {/* Description */}
                <div className="mb-7">

                  <h4 className="text-lg font-bold text-gray-800 mb-3">
                    Project Overview
                  </h4>

                  <p className="text-gray-600 leading-8">
                    {project.description}
                  </p>

                </div>

                {/* Features and Contribution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                  <div>

                    <h4 className="text-lg font-bold text-gray-800 mb-4">
                      Key Features
                    </h4>

                    <ul className="space-y-3">

                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-gray-600"
                        >
                          <span className="text-purple-700 font-bold">
                            ✓
                          </span>

                          <span>{feature}</span>
                        </li>
                      ))}

                    </ul>

                  </div>

                  <div>

                    <h4 className="text-lg font-bold text-gray-800 mb-4">
                      My Contribution
                    </h4>

                    <p className="text-gray-600 leading-8">
                      {project.contribution}
                    </p>

                  </div>

                </div>

                {/* Technologies */}
                <div className="mt-8 pt-6 border-t border-gray-100">

                  <h4 className="text-lg font-bold text-gray-800 mb-4">
                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-3">

                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-purple-50 text-purple-700
                        px-4 py-2 rounded-lg text-sm font-medium
                        border border-purple-100"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

