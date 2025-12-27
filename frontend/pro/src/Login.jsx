import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async () => {
    setError("");

    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed. Please try again.");
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
      } else {
        setError("Invalid response from server.");
      }
    } catch (err) {
      setError("Could not connect to server. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    // UI-only demo handler; wire this to your backend Google OAuth if available
    window.location.href = "http://localhost:5000/auth/google";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black p-4">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-md p-8 border border-white/10">
        <h1 className="text-3xl font-extrabold text-white text-center mb-2">
          Welcome Back
        </h1>
        <p className="text-center text-white/80 mb-6">
          Sign in to continue planning your perfect trip.
        </p>

        {error && (
          <div className="mb-4 bg-red-500/80 text-white text-sm px-4 py-2 rounded-lg">
            {error}
          </div>
        )}

        <label className="block mb-3 text-white text-sm font-semibold">
          Email
          <input
            type="email"
            placeholder="you@example.com"
            className="mt-1 w-full p-2 rounded-lg border border-white/40 bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="block mb-4 text-white text-sm font-semibold">
          Password
          <input
            type="password"
            placeholder="********"
            className="mt-1 w-full p-2 rounded-lg border border-white/40 bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <div className="space-y-3 mt-2">
          <button
            onClick={submit}
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold text-white shadow-lg transition-all ${
              loading
                ? "bg-red-400/60 cursor-not-allowed"
                : "bg-red-600 hover:bg-red-700 hover:scale-[1.02]"
            }`}
          >
            {loading ? "Logging in..." : "Login with email"}
          </button>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full py-3 rounded-xl font-semibold bg-white text-gray-900 shadow-lg hover:bg-gray-100 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 text-sm"
          >
            <span className="inline-block rounded-full bg-white border border-gray-300 w-5 h-5 flex items-center justify-center text-[10px] font-bold text-blue-500">
              G
            </span>
            Continue with Google
          </button>
        </div>

        <p className="text-sm mt-4 text-center text-white/90">
          No account?{" "}
          <Link to="/signup" className="font-semibold underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
