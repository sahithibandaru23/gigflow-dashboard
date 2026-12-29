import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Layers, Eye, EyeOff } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (
      email === "admin@gigflow.example" &&
      password === "Admin@123"
    ) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard", { replace: true });
    } else {
      setError("Invalid email or password.");
    }
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2">

      {/* Left branding section */}
      <div className="hidden md:flex flex-col justify-center bg-indigo-700 p-12 text-white">

        <div className="flex items-center gap-3 mb-10">
          <Layers size={36} />
          <h1 className="text-3xl font-bold">GigFlow</h1>
        </div>

        <h2 className="text-4xl font-bold leading-tight">
          Manage work.
          Empower people.
        </h2>

        <p className="mt-5 text-indigo-100">
          Manage jobs, track progress and organize your
          gig-work platform in one place.
        </p>

      </div>

      {/* Right login section */}
      <div className="flex items-center justify-center bg-slate-50 p-6">

        <div className="w-full max-w-md">

          <div className="flex items-center gap-2 text-indigo-600 mb-8">
            <Layers size={28} />
            <span className="text-2xl font-bold">GigFlow</span>
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            Welcome back
          </h2>

          <p className="mt-2 text-slate-500">
            Sign in to access your dashboard.
          </p>

          <form onSubmit={handleLogin} noValidate className="mt-8 space-y-5">

            <div>
              <label htmlFor="email" className="block mb-2 font-medium">
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="w-full rounded-lg border border-slate-300 bg-white p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-2 font-medium">
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-500"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 p-3 font-medium text-white hover:bg-indigo-700"
            >
              Sign In
            </button>

          </form>

          <div className="mt-6 rounded-lg bg-indigo-50 p-4 text-sm text-slate-600">
            <p className="font-semibold text-indigo-700">
              Demo Credentials
            </p>
            <p className="mt-2">Email: admin@gigflow.example</p>
            <p>Password: Admin@123</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;