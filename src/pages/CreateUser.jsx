import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    isAgency: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const { fullName, phoneNumber, email, password } = formData;
    if (!fullName || !phoneNumber || !email || !password) {
      alert("Please fill all required fields.");
      return;
    }
    navigate("/login");
  };

  return (
    <div className="flex flex-col bg-gray-100 w-80 mx-auto p-4 rounded mt-5">
      <div className="mt-5">
        <h2 className="text-2xl font-bold leading-snug">
          Create your<br />PopX account
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>
      </div>

      <div className="mt-8 space-y-6">
        <div className="relative border border-gray-300 rounded-md px-3 pt-4 pb-2 bg-white">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-purple-600">
            Full Name *
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter full name"
            className="w-full text-sm outline-none bg-transparent placeholder-gray-400"
          />
        </div>

        <div className="relative border border-gray-300 rounded-md px-3 pt-4 pb-2 bg-white">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-purple-600">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Enter phone number"
            className="w-full text-sm outline-none bg-transparent placeholder-gray-400"
          />
        </div>

        <div className="relative border border-gray-300 rounded-md px-3 pt-4 pb-2 bg-white">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-purple-600">
            Email Address *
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
            Password *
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

        <div className="relative border border-gray-300 rounded-md px-3 pt-4 pb-2 bg-white">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-semibold text-purple-600">
            Company Name
          </label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Enter company name"
            className="w-full text-sm outline-none bg-transparent placeholder-gray-400"
          />
        </div>

        {/* Agency Radio */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Are you an Agency?</p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="isAgency"
                value="yes"
                checked={formData.isAgency === "yes"}
                onChange={handleChange}
                className="accent-purple-600"
              />
              Yes
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="isAgency"
                value="no"
                checked={formData.isAgency === "no"}
                onChange={handleChange}
                className="accent-purple-600"
              />
              No
            </label>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-md text-sm transition-colors"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default CreateUser;