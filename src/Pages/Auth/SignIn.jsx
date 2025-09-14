import React, { useState } from "react";
import BGImage from "../../../public/Images/bg.png";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "../../redux/service/authApi";

function SignIn() {
  const navigate = useNavigate();

  const [login] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const result = await login({ email, password }).unwrap();

      console.log("Login Success:", result);

      localStorage.setItem("seclob-token", result.data.token);
      localStorage.setItem("seclob-userId", result.data.currentUser._id);

      alert("Login successful!");
      navigate("/");
    } catch (error) {
      console.error("Sign In Error:", error);
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="min-h-screen flex">

      <div className="w-2/3 flex flex-col justify-center items-center p-10 gap-10 mt-16">
        <h1 className="text-5xl font-bold text-[#EDA415] mb-6 text-center">
          Sign In to <br /> Your Account
        </h1>

        <form
          className="w-full max-w-md flex flex-col justify-center items-center space-y-4"
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-4 rounded bg-gray-100 focus:outline w-full"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-4 rounded bg-gray-100 focus:outline w-full"
          />

          <button
            type="submit"
            className="bg-[#EDA415] text-white p-4 rounded-4xl font-semibold hover:bg-yellow-500 transition w-1/2 cursor-pointer"
          >
            SIGN IN
          </button>
        </form>
      </div>

  
      <div
        className="w-1/3 bg-cover"
        style={{ backgroundImage: `url(${BGImage})` }}
      >
        <div className="h-full flex flex-col justify-center items-center gap-5 text-white p-14">
          <h1 className="text-5xl font-bold mb-4">Hello Friend!</h1>
          <p className="mb-6 text-center font-light text-xl">
            Enter your personal details and
            <br />
            start your journey with us
          </p>
          <button
            className="border rounded-3xl border-white text-white px-14 py-3 hover:bg-white hover:text-blue-800 transition cursor-pointer"
            onClick={() => navigate("/signUp")}
          >
            SIGN UP
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
