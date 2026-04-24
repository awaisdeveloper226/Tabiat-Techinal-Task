"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
  });
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (statusFilter) params.append("status", statusFilter);
    if (priorityFilter) params.append("priority", priorityFilter);

    const res = await fetch(`/api/tasks?${params.toString()}`);
    const data = await res.json();
    setTasks(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, [statusFilter, priorityFilter]);

  const createTask = async () => {
    if (!form.title.trim()) return alert("Title is required");

    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setForm({
        title: "",
        description: "",
        status: "todo",
        priority: "medium",
      });
      fetchTasks();
    } else {
      const err = await res.json();
      alert(err.error || "Failed to create task");
    }
  };

  const updateStatus = async (id, newStatus) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    if (!confirm("Delete this task?")) return;
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    fetchTasks();
  };

  const priorityColor = (priority) => {
    if (priority === "high") return "bg-red-100 text-red-700";
    if (priority === "medium") return "bg-yellow-100 text-yellow-700";
    return "bg-green-100 text-green-700";
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Task Manager</h1>

        {/* Filters */}
        <div className="bg-white p-4 rounded-xl shadow-sm flex flex-wrap gap-3 mb-6">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">All Status</option>
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">All Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button
            onClick={() => {
              setStatusFilter("");
              setPriorityFilter("");
            }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm transition"
          >
            Reset
          </button>
        </div>

        {/* Create Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            createTask();
          }}
          className="bg-white p-5 rounded-xl shadow-sm mb-6"
        >
          <input
            type="text"
            placeholder="Task title *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border rounded-lg p-3 w-full mb-3 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <textarea
            placeholder="Task description (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border rounded-lg p-3 w-full mb-3 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={2}
          />

          <div className="flex flex-wrap gap-3 items-center">
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="border rounded-lg px-3 py-2 text-sm text-black"
            >
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>

            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              className="border rounded-lg px-3 py-2 text-sm text-black"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm transition"
            >
              Add Task
            </button>
          </div>
        </form>

        {/* Task List */}
        {loading && <p className="text-gray-500 mb-4">Loading tasks...</p>}

        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white shadow-sm hover:shadow-md transition rounded-xl p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3"
            >
              <div>
                <h3 className="font-semibold text-gray-800 text-lg">
                  {task.title}
                </h3>
                {task.description && (
                  <p className="text-sm text-gray-500">{task.description}</p>
                )}
                <span
                  className={`inline-block mt-2 px-2 py-1 rounded-full text-xs font-medium ${priorityColor(task.priority)}`}
                >
                  {task.priority}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={task.status}
                  onChange={(e) => updateStatus(task.id, e.target.value)}
                  className="border rounded-lg px-2 py-1 text-sm text-black"
                >
                  <option value="todo">Todo</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {!loading && tasks.length === 0 && (
            <div className="text-center py-10 text-gray-500 bg-white rounded-xl shadow-sm">
              No tasks found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
