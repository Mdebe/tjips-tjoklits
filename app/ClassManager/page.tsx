"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ClassManager() {
  const [classes, setClasses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    description: "",
    day: "",
    time: "",
    duration: "",
    price: "",
    image_url: "",
    level: "beginner",
  });

  const [editId, setEditId] = useState<string | null>(null);

  // 📦 FETCH
  const fetchClasses = async () => {
    const { data } = await supabase
      .from("classes")
      .select("*")
      .order("created_at", { ascending: false });

    setClasses(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // ➕ ADD
  const addClass = async () => {
    await supabase.from("classes").insert([
      { ...form, price: Number(form.price) },
    ]);

    resetForm();
    fetchClasses();
  };

  // ✏️ UPDATE
  const updateClass = async () => {
    await supabase
      .from("classes")
      .update({ ...form, price: Number(form.price) })
      .eq("id", editId);

    resetForm();
    fetchClasses();
  };

  // ❌ DELETE
  const deleteClass = async (id: string) => {
    await supabase.from("classes").delete().eq("id", id);
    fetchClasses();
  };

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      day: "",
      time: "",
      duration: "",
      price: "",
      image_url: "",
      level: "beginner",
    });
    setEditId(null);
  };

  const startEdit = (c: any) => {
    setForm(c);
    setEditId(c.id);
  };

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">

      <h1 className="text-xl md:text-2xl font-bold mb-4">
        🎓 Class Management
      </h1>

      {/* FORM */}
      <div className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-3 gap-3">

        <input
          placeholder="Title"
          className="border p-2 rounded w-full"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Day"
          className="border p-2 rounded w-full"
          value={form.day}
          onChange={(e) => setForm({ ...form, day: e.target.value })}
        />

        <input
          placeholder="Time"
          className="border p-2 rounded w-full"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
        />

        <input
          placeholder="Duration"
          className="border p-2 rounded w-full"
          value={form.duration}
          onChange={(e) => setForm({ ...form, duration: e.target.value })}
        />

        <input
          placeholder="Price"
          type="number"
          className="border p-2 rounded w-full"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          placeholder="Image URL"
          className="border p-2 rounded w-full"
          value={form.image_url}
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
        />

        <select
          className="border p-2 rounded w-full"
          value={form.level}
          onChange={(e) => setForm({ ...form, level: e.target.value })}
        >
          <option>beginner</option>
          <option>intermediate</option>
          <option>advanced</option>
          <option>kids</option>
        </select>

        <textarea
          placeholder="Description"
          className="border p-2 rounded w-full md:col-span-2"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        {/* BUTTONS */}
        <div className="flex flex-col md:flex-row gap-2 md:col-span-3">

          <button
            onClick={editId ? updateClass : addClass}
            className="bg-pink-500 text-white p-2 rounded w-full md:w-auto"
          >
            {editId ? "Update Class" : "Add Class"}
          </button>

          {editId && (
            <button
              onClick={resetForm}
              className="bg-gray-300 p-2 rounded w-full md:w-auto"
            >
              Cancel
            </button>
          )}

        </div>

      </div>

      {/* LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

        {loading ? (
          <p>Loading...</p>
        ) : classes.map((c) => (
          <div key={c.id} className="bg-white p-4 rounded-xl shadow">

            <h2 className="font-bold text-lg">{c.title}</h2>
            <p className="text-sm text-gray-500">{c.description}</p>

            <div className="mt-2 text-sm">
              📅 {c.day} | ⏰ {c.time}
            </div>

            <div className="text-sm">
              ⏳ {c.duration} | 💰 R{c.price}
            </div>

            <div className="text-xs mt-1">
              Level: {c.level}
            </div>

            {c.image_url && (
              <img
                src={c.image_url}
                className="w-full h-32 object-cover rounded mt-2"
              />
            )}

            {/* ACTIONS */}
            <div className="flex gap-2 mt-3 flex-wrap">

              <button
                onClick={() => startEdit(c)}
                className="bg-blue-500 text-white px-3 py-1 text-xs rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteClass(c.id)}
                className="bg-red-500 text-white px-3 py-1 text-xs rounded"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}