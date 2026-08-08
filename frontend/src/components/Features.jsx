import { Link } from "react-router-dom";
import {
  FaRobot,
  FaVideo,
  FaComments
} from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaComments size={35} />,
      title: "Real-Time Chat",
      desc: "Practice languages instantly with learners worldwide.",
      link: "/friends"
    },
    {
      icon: <FaVideo size={35} />,
      title: "Video Calling",
      desc: "Improve speaking skills through live conversations.",
      link: "/video"
    },
    {
      icon: <FaRobot size={35} />,
      title: "AI Tutor",
      desc: "Receive grammar corrections and learning suggestions.",
      link: "/ai"
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-8 mt-24 px-10 pb-16">

      {features.map((feature, index) => (
        <Link
          key={index}
          to={feature.link}
          className="bg-white/10 backdrop-blur-md p-8 rounded-2xl text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="mb-4 text-purple-200 group-hover:text-white transition-colors">
              {feature.icon}
            </div>

            <h2 className="text-2xl font-semibold mb-3">
              {feature.title}
            </h2>

            <p className="text-gray-200">
              {feature.desc}
            </p>
          </div>

          <div className="mt-6 text-sm font-semibold text-purple-200 group-hover:text-white flex items-center gap-2">
            Explore Feature &rarr;
          </div>
        </Link>
      ))}

    </div>
  );
}

export default Features;