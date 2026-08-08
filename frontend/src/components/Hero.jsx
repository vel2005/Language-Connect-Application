import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="text-center mt-24 px-6">

      <h1 className="text-6xl font-bold text-white max-w-5xl mx-auto">

        Learn Languages Through
        Real Conversations

      </h1>

      <p className="text-xl text-gray-200 mt-6 max-w-3xl mx-auto">

        Connect with native speakers,
        practice through chat and video calls,
        and improve faster with AI-powered learning.

      </p>

      <div className="mt-10 flex justify-center gap-4">

        <Link
          to="/register"
          className="bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 active:scale-95 transition-all duration-200 shadow-md cursor-pointer"
        >
          Start Learning
        </Link>

        <Link
          to="/ai"
          className="border border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/20 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          Try AI Tutor
        </Link>

      </div>

    </div>
  );
}

export default Hero;