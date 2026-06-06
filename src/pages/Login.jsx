import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = () => {
    if (!formData.email || !formData.password) {
      alert("Please enter email and password.");
      return;
    }
    navigate("/home");
  };

  return (
    <div className="flex flex-col bg-gray-100 w-80 mx-auto p-4 rounded mt-10">
      <div className="mt-10">
        <h2 className="text-2xl font-bold leading-snug">
          Signin to your<br />PopX account
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>
      </div>

      <div className="mt-8 space-y-6">
        <div className="relative border border-gray-300 rounded-md px-3 pt-4 pb-2 bg-white">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-purple-600">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            className="w-full text-sm outline-none bg-transparent placeholder-gray-400"
          />
        </div>

        <div className="relative border border-gray-300 rounded-md px-3 pt-4 pb-2 bg-white">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-purple-600">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full text-sm outline-none bg-transparent placeholder-gray-400"
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-md text-sm transition-colors"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;