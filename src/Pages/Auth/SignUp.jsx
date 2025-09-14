import React, { useState } from "react";
import BGImage from "../../../public/Images/bg.png";
import { useSignUpMutation } from "../../redux/service/authApi";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const [signUp] = useSignUpMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const result = await signUp({ username: name, email, password }).unwrap();
      console.log("Sign Up Success:", result);
      alert("Account Created Successfully!");
      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error("Sign Up Error:", error);

      if (error.data.message == "Ueser exist") {
        alert("Email already used");
      }

      alert("Failed to create account!");
      navigate("/singIn");
    }
  };

  return (
    <div className="min-h-screen flex">
      <div
        className="w-1/3 bg-cover"
        style={{ backgroundImage: `url(${BGImage})` }}
      >
        <div className="h-full flex flex-col justify-center items-center gap-5 text-white p-14">
          <h1 className="text-5xl font-bold mb-4">Welcome Back!</h1>
          <p className="mb-6 text-center font-light text-xl">
            To keep connected with us please
            <br />
            login with your personal info
          </p>
          <button
            className="border rounded-3xl border-white text-white px-14 py-3 hover:bg-white hover:text-blue-800 transition cursor-pointer"
            onClick={() => navigate("/signIn")}
          >
            SIGN IN
          </button>
        </div>
      </div>

      <div className="w-2/3 flex flex-col justify-center items-center p-10 gap-10 mt-16">
        <h1 className="text-5xl font-bold text-[#EDA415] mb-6">
          Create Account
        </h1>

        <form
          className="w-full max-w-md flex flex-col justify-center items-center space-y-4"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-4 rounded bg-gray-100 focus:outline w-full"
          />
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
            SIGN UP
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
