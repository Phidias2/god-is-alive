import React from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
function Button({ children, variant = "default", className = "", ...props }) {
  const base =
    "inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium transition-colors";
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
    ghost: "bg-gray-100 hover:bg-gray-200 text-sm text-gray-800",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Input({ className = "", ...props }) {
  return (
    <input
      className={`border border-gray-300 w-full rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      {...props}
    />
  );
}


export default function Login() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");

  const mutation = useMutation({
    mutationFn: async ({ email, password }) => {
      const res = await axios.post("/api/login", { email, password });
      return res.data;
    },
    onError: (err) => {
      setError("Échec de connexion. Veuillez réessayer.");
    },
    onSuccess: (data) => {
      console.log("Connexion réussie:", data);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex = /^.{6,}$/;

    if (!emailRegex.test(email)) {
      setError("Email invalide.");
      return;
    }

    if (!passRegex.test(password)) {
      setError("Mot de passe trop court (min. 6 caractères).");
      return;
    }

    mutation.mutate({ email, password });
  };

  return (
    <>
    <Header />
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      {mutation.isLoading && <Loader />}

      <h1 className="text-2xl font-semibold mb-6">Welcome back</h1>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 bg-white"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <div className="text-sm text-right text-blue-600 hover:underline">
          <a href="#">Forgot Password?</a>
        </div>
        <Button type="submit" className="w-full">
          Sign in
        </Button>
      </form>

      <div className="my-4 text-gray-400 text-sm">or</div>

      <div className="flex flex-col gap-2 w-full max-w-md">
        <Button variant="ghost">Continue with Google</Button>
        <Button variant="ghost">Continue with Facebook</Button>
      </div>

      <p className="text-sm text-gray-600 mt-6">
        Don't have an account?{' '}
        <a href="#" className="text-blue-600 hover:underline">
          Join us
        </a>
      </p>
    </div>
    <Footer />
    </>
  );
}
