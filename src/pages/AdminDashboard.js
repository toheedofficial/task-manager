import { useEffect, useState } from "react";
import { apiCall } from "../api";

export default function AdminDashboard({ user, setUser }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [deadline, setDeadline] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await apiCall({ action: "getTasks" });
      if (res.tasks) setTasks(res.tasks.slice(1)); // skip header
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
    const interval = setInterval(fetchTasks, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleAddTask = async () => {
    if (!title || !description || !assignedTo || !deadline) return;
    await apiCall({ action: "addTask", title, description, assignedTo, deadline });
    fetchTasks();
    setTitle(""); setDescription(""); setAssignedTo(""); setDeadline("");
  };

  const total = tasks.length;
  const completed = tasks.filter((t) => t[4] === "Completed").length;
  const pending = tasks.filter((t) => t[4] === "Pending").length;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          onClick={() => { setUser(null); localStorage.removeItem("user"); }}
        >
          Logout
        </button>
      </div>

      <div className="mb-6">
        <p>Total: {total} | Completed: {completed} | Pending: {pending}</p>
      </div>

      <div className="mb-6 space-y-2">
        <h3 className="font-semibold text-lg">Add Task</h3>
        <input className="border px-2 py-1 rounded w-full" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="border px-2 py-1 rounded w-full" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input className="border px-2 py-1 rounded w-full" placeholder="Assign To Email" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} />
        <input type="date" className="border px-2 py-1 rounded w-full" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" onClick={handleAddTask}>Add Task</button>
      </div>

      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Title</th>
            <th className="border px-2 py-1">Assigned To</th>
            <th className="border px-2 py-1">Status</th>
            <th className="border px-2 py-1">Deadline</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t[0]}>
              <td className="border px-2 py-1">{t[1]}</td>
              <td className="border px-2 py-1">{t[3]}</td>
              <td className="border px-2 py-1">{t[4]}</td>
              <td className="border px-2 py-1">{t[5]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}