// Dashboard.jsx
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();


  return (
    <div className="flex flex-col h-90% mt-10 bg-gray-100 w-80 mx-auto p-4">
      <div className="text-start mt-80">
        <h2 className="text-3xl font-bold mb-4">Welcome to PopX</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <div className="flex flex-col items-center justify-center mt-4">
          <button
            onClick={() => navigate("/create-account")}
            className="bg-blue-600 text-white w-full py-2 rounded mt-4 cursor-pointer"
          >
            Create Account
          </button>
          <button
            onClick={() => navigate("/login")}
            className="bg-violet-400 hover:bg-violet-500 transition tranform text-white w-full py-2 rounded mt-4 cursor-pointer"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;