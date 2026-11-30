import About from "./(components)/About/page";
import Contact from "./(components)/Contact/page";
import Education from "./(components)/Education/page";
import Home from "./(components)/Home/page";
import Navbar from "./(components)/NavBar/page";
import Projects from "./(components)/Projects/page";
import Skills from "./(components)/Skills/page";


export default function Page() {
  return (
    <main>

      <Navbar />
      <div className="pt-16">
        
      <Home />

      <About />

      <Education/>

      <Skills />

      <Projects />

      <Contact />
      </div>


    </main>
  );
}