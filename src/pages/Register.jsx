import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    address: "",
    mobile: "",
    email: "",
    password: "",
    confirmPassword: "",
    image: null,
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : files ? files[0] : value,
    }));
  };

  const generateToken = () =>
    Math.random().toString(36).substring(2) + Date.now();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    const {
      firstName,
      lastName,
      dob,
      gender,
      address,
      mobile,
      email,
      password,
      confirmPassword,
      image,
      terms,
    } = form;

    /* ===== Validation ===== */
    if (
      !firstName ||
      !lastName ||
      !dob ||
      !gender ||
      !address ||
      !mobile ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      toast.error("All fields are required");
      setLoading(false);
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      toast.error("Mobile number must be 10 digits");
      setLoading(false);
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Invalid email format");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      setLoading(false);
      return;
    }

    if (!image) {
      toast.error("Please upload profile image");
      setLoading(false);
      return;
    }

    if (!terms) {
      toast.error("You must accept Terms & Conditions");
      setLoading(false);
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some((u) => u.email === email)) {
      toast.error("Email already registered");
      setLoading(false);
      return;
    }

    toast.info("Creating your account...");

    const reader = new FileReader();
    reader.onload = () => {
      const newUser = {
        id: Date.now(),
        firstName,
        lastName,
        dob,
        gender,
        address,
        mobile,
        email,
        password,
        image: reader.result,
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      /* 🔐 AUTO LOGIN */
      const token = generateToken();
      localStorage.setItem("authToken", token);
      localStorage.setItem("authUser", JSON.stringify(newUser));

      toast.success("Welcome! Account created 🎉");

      setTimeout(() => {
        navigate("/");
      }, 1200);
    };

    reader.readAsDataURL(image);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-blue-600">Create Account</h1>
          <p className="text-sm text-gray-500">Track your expenses smarter</p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <input
              name="firstName"
              placeholder="First Name"
              className="input"
              onChange={handleChange}
            />
            <input
              name="lastName"
              placeholder="Last Name"
              className="input"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="label">Date of Birth</label>
            <input
              type="date"
              name="dob"
              className="input"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="label">Gender</label>
            <select name="gender" className="input" onChange={handleChange}>
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="label">Address</label>
            <textarea
              name="address"
              rows="2"
              className="input resize-none"
              placeholder="Your address"
              onChange={handleChange}
            />
          </div>

          <input
            name="mobile"
            placeholder="Mobile Number"
            className="input"
            onChange={handleChange}
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="input"
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            className="input"
            onChange={handleChange}
          />

          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            className="input"
            onChange={handleChange}
          />

          <div>
            <label className="label">Profile Image</label>
            <input
              type="file"
              accept="image/*"
              name="image"
              onChange={handleChange}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
            />
          </div>

          <label className="flex items-start gap-2 text-sm text-gray-600">
            <input type="checkbox" name="terms" onChange={handleChange} />I
            agree to <span className="text-blue-600">Terms & Conditions</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold transition
          ${
            loading
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="text-sm text-center text-gray-500 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium">
            Login
          </Link>
        </p>
      </div>

      {/* Styles */}
      <style>
        {`
          .input {
            width: 100%;
            padding: 12px;
            border-radius: 0.75rem;
            border: 1px solid #e5e7eb;
            outline: none;
          }
          .input:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
          }
          .label {
            font-size: 0.875rem;
            color: #6b7280;
            margin-bottom: 4px;
            display: block;
          }
        `}
      </style>
    </div>
  );
};

export default Register;
