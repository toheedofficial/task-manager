import { useEffect, useState } from "react";
import { apiCall } from "../api";

export default function EmployeeDashboard({ user, setUser }) {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await apiCall({ action: "getTasks" });
      if (res.tasks) setTasks(res.tasks.slice(1));
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    fetchTasks();
    const interval = setInterval(fetchTasks, 5000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = async (id, status) => {
    await apiCall({ action: "updateTask", id, status });
    fetchTasks();
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Employee Dashboard</h2>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          onClick={() => { setUser(null); localStorage.removeItem("user"); }}
        >
          Logout
        </button>
      </div>

      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Title</th>
            <th className="border px-2 py-1">Status</th>
            <th className="border px-2 py-1">Deadline</th>
            <th className="border px-2 py-1">Update</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => {
            const isOverdue = new Date(task[5]) < new Date() && task[4] !== "Completed";
            return (
              <tr key={task[0]} className={isOverdue ? "bg-red-100" : ""}>
                <td className="border px-2 py-1">{task[1]}</td>
                <td className="border px-2 py-1">{task[4]}</td>
                <td className="border px-2 py-1">{task[5]}</td>
                <td className="border px-2 py-1">
                  <select
                    value={task[4]}
                    onChange={(e) => updateStatus(task[0], e.target.value)}
                    className="border px-2 py-1 rounded"
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}