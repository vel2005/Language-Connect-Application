import { useState } from "react";
import Navbar from "../components/Navbar";
import { translateText } from "../services/translationService";

function Translation() {

  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");

  const [source, setSource] = useState("en");
  const [target, setTarget] = useState("ta");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTranslate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");

    try {
      const response = await translateText(
        text,
        source,
        target
      );

      if (response && response.translatedText) {
        setTranslatedText(response.translatedText);
      } else {
        setError("Translation service failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.error || err.response?.data?.message || "Translation service unavailable. Please check backend connection.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Navbar />
      <div className="p-6 md:p-10 max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-2 text-black flex items-center gap-2">
          <span>🌐</span> AI Instant Translation
        </h1>
        <p className="text-gray-700 mb-6 font-medium">Accurate real-time neural translation between major global languages.</p>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-black uppercase tracking-wider">From:</span>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="bg-white border border-gray-300 p-3 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium cursor-pointer"
              >
                <option value="en">English</option>
                <option value="ta">Tamil</option>
                <option value="hi">Hindi</option>
                <option value="fr">French</option>
                <option value="es">Spanish</option>
                <option value="de">German</option>
              </select>
            </div>

            <span className="text-gray-400 text-xl font-bold">➔</span>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-black uppercase tracking-wider">To:</span>
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="bg-white border border-gray-300 p-3 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium cursor-pointer"
              >
                <option value="ta">Tamil</option>
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="fr">French</option>
                <option value="es">Spanish</option>
                <option value="de">German</option>
              </select>
            </div>
          </div>

          <textarea
            rows="6"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-white border border-gray-300 p-4 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
            placeholder="Enter text to translate..."
          />

          <button
            onClick={handleTranslate}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold px-8 py-3.5 mt-4 rounded-xl shadow transition-all duration-200 cursor-pointer disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                </svg>
                <span>Translating...</span>
              </>
            ) : (
              <span>Translate Now</span>
            )}
          </button>
        </div>

        {error && (
          <div className="mt-8 bg-red-50 border border-red-200 p-6 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold mb-2 text-red-700 flex items-center gap-2">
              <span>⚠️</span> Translation Error
            </h2>
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        )}

        {translatedText && !error && (
          <div className="mt-8 bg-white border border-gray-200 p-6 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold mb-3 text-blue-900 flex items-center gap-2">
              <span>🎯</span> Translated Result
            </h2>
            <p className="text-black text-xl leading-relaxed bg-blue-50/50 p-5 rounded-xl border border-blue-100 font-medium">
              {translatedText}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Translation;