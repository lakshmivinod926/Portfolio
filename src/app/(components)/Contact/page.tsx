



export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-white px-6 md:px-16 py-24"
    >
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-purple-700 font-semibold uppercase tracking-widest">
            Let's Connect
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-3">
            Contact Me
          </h2>

          <div className="w-20 h-1 bg-purple-700 mx-auto mt-5 rounded-full" />

          <p className="text-gray-600 mt-6 max-w-xl mx-auto leading-7">
            I am open to opportunities, collaborations and
            connecting with professionals in the software
            development field.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <div className="bg-gray-50 p-7 rounded-2xl border border-gray-100">
            <h3 className="text-lg font-bold text-purple-700">
              Email
            </h3>
            <p className="text-gray-600 mt-3 break-all">
              lakshmivinod926@gmail.com
            </p>
          </div>

          <div className="bg-gray-50 p-7 rounded-2xl border border-gray-100">
            <h3 className="text-lg font-bold text-purple-700">
              Location
            </h3>
            <p className="text-gray-600 mt-3">
              Kerala, India
            </p>
          </div>

          <div className="bg-gray-50 p-7 rounded-2xl border border-gray-100">
            <h3 className="text-lg font-bold text-purple-700">
              LinkedIn
            </h3>
            <a
              href="https://www.linkedin.com/in/lakshmi-vinod-4380b3259"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 mt-3 inline-block hover:text-purple-700"
            >
              Visit my LinkedIn profile
            </a>
          </div>

         
        </div>

        <div className="text-center mt-12">
          <a
            href="mailto:lakshmivinod926@gmail.com"
            className="inline-block bg-purple-700 text-white
            px-8 py-3 rounded-lg font-semibold
            hover:bg-purple-800 transition shadow-md"
          >
            Send Me an Email
          </a>
        </div>

      </div>
    </section>
  );
}
