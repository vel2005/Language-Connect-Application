import { useState } from "react";
import Navbar from "../components/Navbar";
import { correctGrammar } from "../services/aiService";

function AITutor() {

  const [text, setText] =
    useState("");

  const [result, setResult] =
    useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheck = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");

    try {
      const response = await correctGrammar(text);
      if (response && response.result) {
        setResult(response);
      } else {
        setError("Grammar check failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.error || err.response?.data?.message || "AI Tutor service unavailable. Please check backend connection.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="p-6 md:p-10 max-w-4xl mx-auto">

        <h1 className="text-3xl font-extrabold mb-2 text-black flex items-center gap-2">
          <span>🤖</span> AI Language & Grammar Tutor
        </h1>
        <p className="text-gray-700 mb-6 font-medium">Enter any sentence to check grammar, spelling, and receive real-time structural feedback.</p>

        <div className="glass-card p-6 rounded-2xl shadow-xl bg-white/95">
          <textarea
            rows="6"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-white border border-gray-300 p-4 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-600 font-medium"
            placeholder="Type a sentence to check grammar and get feedback (e.g. 'i goes to school yesterday')..."
          />

          <button
            onClick={handleCheck}
            disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold px-8 py-3.5 mt-4 rounded-xl shadow transition-all duration-200 cursor-pointer disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                </svg>
                <span>Analyzing Sentence...</span>
              </>
            ) : (
              <span>Check Grammar</span>
            )}
          </button>
        </div>

        {error && (
          <div className="mt-8 glass-card border border-red-500/30 p-6 rounded-2xl shadow-2xl bg-white/95">
            <h2 className="text-xl font-bold mb-2 text-red-700 flex items-center gap-2">
              <span>⚠️</span> Grammar Tutor Error
            </h2>
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        )}

        {result && !error && (
          <div className="mt-8 glass-card border border-emerald-500/30 p-6 rounded-2xl shadow-2xl bg-white/95">
            <h2 className="text-xl font-bold mb-4 text-emerald-800 flex items-center gap-2">
              <span>✨</span> AI Tutor Feedback
            </h2>

            <pre className="whitespace-pre-wrap text-black font-sans text-base leading-relaxed bg-emerald-50/60 p-4 rounded-xl border border-emerald-200 font-medium">
              {result.result}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
}

export default AITutor;