// src/pages/LoginPage.jsx
import { useState } from "react";
import { FaLock } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import logo from "../assets/qlogo.jfif";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: "linear-gradient(to bottom right, #003366, #f37021)",
      }}
    >
      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-md px-8 py-10 text-right relative">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src={logo}
            alt="قاصد"
            className="w-28 h-28 object-contain rounded-full border-4 border-orange-400 shadow-md"
          />
        </div>

        {/* Title */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-[#003366]">ورود به قاصد</h2>
          <p className="text-[#f37021] mt-1">با هم، تا مقصد</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div className="relative">
            <input
              type="email"
              placeholder="ایمیل"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pr-12 pl-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f37021]"
            />
            <MdEmail className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#f37021] text-xl" />
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              placeholder="رمز عبور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pr-12 pl-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003366]"
            />
            <FaLock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#003366] text-xl" />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#f37021] hover:bg-orange-600 text-white py-3 rounded-xl font-bold transition duration-200"
          >
            ورود
          </button>
        </form>

        {/* Link */}
        <div className="text-sm text-center text-gray-600 mt-6">
          حساب ندارید؟{" "}
          <a href="#" className="text-[#003366] font-semibold hover:underline">
            ثبت‌نام کنید
          </a>
        </div>
      </div>
    </div>
  );
}
