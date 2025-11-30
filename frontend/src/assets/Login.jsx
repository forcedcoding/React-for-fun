import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGlobal } from "../context/GlobalContext";

const Login = () => {
  const [input, setInput] = useState("");
  const { setUsername } = useGlobal();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (input.trim() === "") return;
    setUsername(input.trim());
    navigate("/"); 
  };

  return (
    <main className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-xl">
        <h2 className="text-2xl font-semibold mb-4 text-center">Welcome!</h2>
        <input
          type="text"
          placeholder="Enter your name"
          className="border rounded-lg px-4 py-2 w-64 mb-4"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-700 transition"
        >
          Login
        </button>
      </div>
    </main>
  );
};

export default Login;
