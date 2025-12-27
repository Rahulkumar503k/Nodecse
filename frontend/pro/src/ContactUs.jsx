import { useState } from "react";

export default function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        let errorMessage = "Failed to send message. Please try again.";
        try {
          const data = await res.json();
          errorMessage = data.message || errorMessage;
        } catch {
          errorMessage = `Server error: ${res.status} ${res.statusText}`;
        }
        setError(errorMessage);
        return;
      }

      const data = await res.json();
      setSuccess(data.message || "Thank you for contacting us! We'll get back to you soon.");
      // Clear form
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("Contact form error:", err);
      setError(`Could not connect to server: ${err.message}. Make sure the backend server is running on port 5000.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-black via-gray-900 to-black text-white px-6 py-10 flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-2xl space-y-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2">Contact us</h1>
          <p className="text-gray-300 text-sm md:text-base">
            Have feedback, feature ideas or issues with a booking? Reach out and we'll get back to you.
          </p>
        </div>

        {error && (
          <div className="bg-red-500/80 text-white text-sm px-4 py-2 rounded-lg">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-500/80 text-white text-sm px-4 py-2 rounded-lg">
            {success}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex flex-col text-sm md:text-base">
              <label className="mb-1 text-gray-200">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3 py-2 rounded-xl bg-black/70 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
            <div className="flex flex-col text-sm md:text-base">
              <label className="mb-1 text-gray-200">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-3 py-2 rounded-xl bg-black/70 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
          </div>

          <div className="flex flex-col text-sm md:text-base">
            <label className="mb-1 text-gray-200">Message</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="px-3 py-2 rounded-xl bg-black/70 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] transition-all text-sm md:text-base"
          >
            {loading ? "Sending..." : "Send message"}
          </button>
        </form>

        <div className="text-xs md:text-sm text-gray-400">
          Or email us at <span className="text-gray-200">support@travelplanner.com</span> ·
          Call: <span className="text-gray-200">+91 9876543210</span>
        </div>
      </div>
    </div>
  );
}
