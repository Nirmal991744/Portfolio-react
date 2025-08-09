import React from "react";

const skills = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
];

export default function Skills() {
  return (
    <div className="py-10 overflow-hidden bg-white">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        My Skills
      </h2>

      <style>{`
        .marquee {
          display: flex;
          width: max-content;
          animation: scroll 40s linear infinite;
          border: 1px solid #ccc;
          padding: 10px 0;
        }
        .marquee-reverse {
          display: flex;
          width: max-content;
          animation: scrollReverse 40s linear infinite;
          border: 1px solid #ccc;
          padding: 10px 0;
        }
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      <div className="w-full overflow-hidden">
        <div className="marquee">
          {[...skills, ...skills].map((logo, i) => (
            <div
              key={`row1-${i}`}
              className="mx-6 flex items-center justify-center"
            >
              <img
                src={logo}
                alt="skill"
                className="w-16 h-16 object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="w-full overflow-hidden mt-6">
        <div className="marquee-reverse">
          {[...skills, ...skills].map((logo, i) => (
            <div
              key={`row2-${i}`}
              className="mx-6 flex items-center justify-center"
            >
              <img
                src={logo}
                alt="skill"
                className="w-16 h-16 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
