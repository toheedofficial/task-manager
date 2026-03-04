import { useState, useEffect } from "react";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // check if user is already logged in
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (!user) return <Login setUser={setUser} />;

  return user.role === "admin" ? (
    <AdminDashboard user={user} setUser={setUser} />
  ) : (
    <EmployeeDashboard user={user} setUser={setUser} />
  );
}

export default App;