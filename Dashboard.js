import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Developer Community Platform 🚀</h1>

      <button onClick={() => navigate("/profile")}>
        Go to Profile 👤
      </button>

      <br /><br />

      <button onClick={() => navigate("/")}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;