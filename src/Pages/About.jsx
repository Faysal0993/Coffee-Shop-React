// About.jsx (Responsive About Page)
import { useState } from "react";

function About() {
  const [Isabout, setIsabout] = useState(false);
  const HandleIsabout = () => setIsabout(true);

  return (
    <div className="px-4 py-10">
      <div className="flex flex-col lg:flex-row items-center gap-10 mb-10">
        <img className="rounded-[25%] w-64 h-64 object-cover" src="https://i.pinimg.com/736x/a4/2e/3e/a42e3ebb8c917c1b6a899abdbc0eedcb.jpg" alt="" />
        <div className="max-w-xl text-center lg:text-left">
          <button onClick={HandleIsabout} className="bg-amber-400 py-2 px-6 text-xl rounded-full mb-4">View All</button>
          <h1 className="text-3xl text-red-900 font-semibold mb-2">About Us</h1>
          <h2 className="text-xl mb-2">I Am Fullstack Web Developer</h2>
          <p>A full-stack developer helps build and maintain both the front-end and the back-end of a website...</p>
        </div>
      </div>

      {!Isabout && (
        <>
          <h1 className="text-3xl text-center mb-6">My Skills</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {["Graphic Design Diploma", "Digital Marketing Diploma", "Cybersecurity Master Degree"].map((title, index) => (
              <div key={index} className="border p-4 bg-white rounded shadow">
                <h2 className="text-xl font-bold text-center mb-2">{title}</h2>
                <p className="text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, illo...</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-center">
            <img src="https://i.pinimg.com/736x/ca/e1/b4/cae1b4f6b223fe5a7bb712b680cffa67.jpg" alt="" className="w-full h-40 object-cover rounded" />
            <img src="https://i.pinimg.com/1200x/f3/0b/48/f30b482856ec9d2f52753459980dfc3f.jpg" alt="" className="w-full h-40 object-cover rounded" />
            <img src="https://i.pinimg.com/736x/79/67/81/7967811738d62f5033fa379e55510788.jpg" alt="" className="w-full h-40 object-cover rounded" />
            <img src="https://i.pinimg.com/736x/8e/5f/eb/8e5feb1a8e9df0fd60b9e6fa6cca0d78.jpg" alt="" className="w-full h-40 object-cover rounded" />
          </div>
        </>
      )}
    </div>
  );
}

export default About;