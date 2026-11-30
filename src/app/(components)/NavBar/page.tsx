
"use client";

function Navbar() {
  const menu = ["Home", "About", "Education", "Skills", "Projects", "Contact"];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-16 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-center">
        <div className="flex items-center justify-center gap-2 sm:gap-6 md:gap-10 w-full overflow-x-auto">
          {menu.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => scrollToSection(item.toLowerCase())}
              className="whitespace-nowrap text-sm sm:text-base font-medium text-gray-700 hover:text-purple-700 transition px-2 py-2"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

