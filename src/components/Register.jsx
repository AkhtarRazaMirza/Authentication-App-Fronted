import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "USER",
    username: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEmailSignup = async (e) => {
    e.preventDefault();
    if (!input.username || !input.email || !input.password) {
      setError("All fields are required");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const payload = {
        email: input.email.trim(),
        password: input.password,
        role: "USER",
        username: input.username.trim(),
      };
      const response = await axios.post(
        "https://api.freeapi.app/api/v1/users/register",
        payload
      );

      console.log(response.data);

      setSuccess(true);

      setInput({
        email: "",
        password: "",
        role: "USER",
        username: "",
      });

    } catch (error) {
      console.error("Error:", error);
      setError(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

 const handleGoogleSignup = () => {
  window.location.href = "https://api.freeapi.app/api/v1/users/google";
};

  const handleGithubSignup = () => {
    window.location.href = "https://api.freeapi.app/api/v1/users/github"
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h2 className="text-2xl font-bold text-white text-center mb-6">
          Create your account
        </h2>

        {/* Register Form */}
        <form onSubmit={handleEmailSignup} className="space-y-4">
          <input
            type="email"
            value={input.email}
            onChange={(e) => setInput({ ...input, email: e.target.value })}
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-gray-700 text-white outline-none"
          />

          <input
            type="password"
            value={input.password}
            onChange={(e) => setInput({ ...input, password: e.target.value })}
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-gray-700 text-white outline-none"
          />

          <input
            value={input.role}
            readOnly
            className="w-full p-3 rounded-lg bg-gray-700 text-white outline-none"
          />

          <input
            type="text"
            value={input.username}
            onChange={(e) => setInput({ ...input, username: e.target.value })}
            placeholder="username"
            className="w-full p-3 rounded-lg bg-gray-700 text-white outline-none"
          />

          <button
            type="submit"
            className={`w-full p-3 rounded-lg text-white font-semibold ${loading ? "bg-gray-500" : "bg-green-600 hover:bg-green-700"}`}
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>

          {error && (
            <p className="text-red-500 text-sm mt-2">{error}</p>
          )}

          {success && (
            <div className="text-green-500 text-sm mt-2 text-center">
              Registration successful!{" "}
              <button
                onClick={() => navigate("/")}
                className="underline text-blue-400"
              >
                Go to Login
              </button>
            </div>
          )}
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-600"></div>
          <span className="px-3 text-gray-400 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-600"></div>
        </div>

        {/* OAuth Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleGoogleSignup}
            className="w-full flex items-center justify-center gap-2 bg-white text-black p-3 rounded-lg hover:bg-gray-200"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
              className="w-5 h-5"
            />
            Sign up with Google
          </button>

          <button
            onClick={handleGithubSignup}
            className="w-full flex items-center justify-center gap-2 bg-gray-700 text-white p-3 rounded-lg hover:bg-gray-600"
          >
            <img
              src="https://www.svgrepo.com/show/512317/github-142.svg"
              alt="github"
              className="w-5 h-5 invert"
            />
            Sign up with GitHub
          </button>
        </div>

        {/* Login Link */}
        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}