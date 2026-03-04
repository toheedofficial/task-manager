import { useState } from "react";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const url = `https://script.google.com/macros/s/AKfycbyS6ZDiK0xsYRa92MA3_xJ87w3ALprSCEugSOztbGcNIknZdEif_s-JcjwB8qHBBowZ7A/exec?action=login&email=${encodeURIComponent(
        email
      )}&password=${encodeURIComponent(password)}`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.success) {
        setUser(data);
        localStorage.setItem("user", JSON.stringify(data));
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Server error, please try again");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md transition-all duration-300 hover:shadow-3xl"
      >
        <h1 className="text-3xl font-extrabold mb-6 text-center text-gray-800">
          Task Manager
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 mb-4 rounded-lg border border-red-300 animate-pulse">
            {error}
          </div>
        )}

        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          required
        />

        <input
          type="password"
          placeholder="********"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition transform"
        >
          Login
        </button>
      </form>
    </div>
  );
}