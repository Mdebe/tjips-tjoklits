"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Image from "next/image";

const statusColors: any = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  baking: "bg-purple-100 text-purple-700",
  ready: "bg-green-100 text-green-700",
  completed: "bg-gray-200 text-gray-700",
  cancelled: "bg-red-100 text-red-600",
};

export default function AdminPage() {
  const router = useRouter();

  const [orders, setOrders] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // 🔐 AUTH
  const checkAuth = async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) router.push("/admin/login");
  };

  // 📦 FETCH
  const fetchOrders = async () => {
    const { data } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    setOrders(data || []);
    setLoading(false);
  };

  const fetchClasses = async () => {
    const { data } = await supabase.from("classes").select("*");
    setClasses(data || []);
  };

  // 🔄 UPDATE STATUS
  const updateStatus = async (id: string, status: string) => {
    await supabase.from("orders").update({ status }).eq("id", id);
    fetchOrders();
  };

  // 🔍 FILTER
  useEffect(() => {
    let temp = [...orders];

    if (filter !== "all") {
      temp = temp.filter((o) => o.status === filter);
    }

    if (search) {
      temp = temp.filter(
        (o) =>
          o.name?.toLowerCase().includes(search.toLowerCase()) ||
          o.cake_type?.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(temp);
  }, [orders, filter, search]);

  useEffect(() => {
    checkAuth();
    fetchOrders();
    fetchClasses();
  }, []);

  // 📊 ANALYTICS
  const totalRevenue = orders.reduce(
    (sum, o) => sum + (o.price || 0),
    0
  );

  const todayOrders = orders.filter((o) => {
    const today = new Date().toDateString();
    return new Date(o.created_at).toDateString() === today;
  }).length;

  return (
    <div className="min-h-screen bg-[#fffaf5]">

      {/* HEADER */}
      <div className="bg-white border-b shadow-sm px-6 py-4 flex justify-between items-center">

        <div className="flex items-center gap-3">
          <Image src="/logo.png" width={50} height={50} alt="logo" />
          <div>
            <h1 className="font-bold text-lg">Admin Dashboard</h1>
            <p className="text-xs text-gray-500">
              Tjips & Tjoklits Management
            </p>
          </div>
        </div>

        <button
          onClick={async () => {
            await supabase.auth.signOut();
            router.push("/");
          }}
          className="text-sm bg-gray-200 px-4 py-2 rounded-full"
        >
          Logout
        </button>

      </div>

      <div className="p-6 max-w-7xl mx-auto">

        {/* 📊 STATS */}
        <div className="grid md:grid-cols-5 gap-4 mb-6">

          <Stat title="Total Orders" value={orders.length} />
          <Stat title="Today" value={todayOrders} />
          <Stat title="Pending" value={orders.filter(o => o.status === "pending").length} />
          <Stat title="Completed" value={orders.filter(o => o.status === "completed").length} />
          <Stat title="Revenue" value={`R${totalRevenue}`} />

        </div>

        {/* FILTER */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">

          <input
            placeholder="Search customer or cake..."
            className="flex-1 p-3 rounded-xl border"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="p-3 rounded-xl border"
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="baking">Baking</option>
            <option value="ready">Ready</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

        </div>

        {/* 📋 ORDERS TABLE */}
        <div className="bg-white rounded-2xl shadow overflow-x-auto mb-10">

          <table className="w-full text-sm">

            <thead className="bg-pink-100">
              <tr>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3">Cake</th>
                <th className="p-3">Details</th>
                <th className="p-3">Image</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr><td className="p-4">Loading...</td></tr>
              ) : filtered.map((order) => (
                <tr key={order.id} className="border-t hover:bg-pink-50">

                  <td className="p-3">
                    <div className="font-medium">{order.name}</div>
                    <a
                      href={`https://wa.me/${order.phone}`}
                      target="_blank"
                      className="text-xs text-green-600"
                    >
                      {order.phone}
                    </a>
                  </td>

                  <td className="p-3">{order.cake_type}</td>

                  <td className="p-3 max-w-xs text-gray-600">
                    {order.description}
                  </td>

                  <td className="p-3">
                    {order.image_url && (
                      <img
                        src={order.image_url}
                        onClick={() => setSelectedImage(order.image_url)}
                        className="w-14 h-14 rounded object-cover cursor-pointer"
                      />
                    )}
                  </td>

                  <td className="p-3">
                    <span className={`px-3 py-1 rounded-full text-xs ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                  </td>

                  <td className="p-3 space-x-1 flex flex-wrap gap-1">

                    {["confirmed","baking","ready","completed"].map((s) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(order.id, s)}
                        className="bg-pink-500 text-white px-2 py-1 rounded text-xs"
                      >
                        {s}
                      </button>
                    ))}

                    <button
                      onClick={() => updateStatus(order.id, "cancelled")}
                      className="bg-red-500 text-white px-2 py-1 rounded text-xs"
                    >
                      ✕
                    </button>

                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>

        {/* 🎓 CLASSES SECTION */}
        <div>
          <h2 className="text-xl font-bold mb-4">Classes</h2>

          <div className="grid md:grid-cols-2 gap-4">

            <div className="flex justify-between items-center mb-4">
  <h2 className="text-xl font-bold">Classes</h2>

  <button
    onClick={() => router.push("/ClassManager")}
    className="bg-pink-500 text-white px-4 py-2 rounded-xl text-sm"
  >
    Manage Classes
  </button>
</div>

          </div>
        </div>

      </div>

      {/* IMAGE MODAL */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/70 flex items-center justify-center"
        >
          <img src={selectedImage} className="max-h-[80vh] rounded-xl" />
        </div>
      )}

    </div>
  );
}

// 📊 STAT
function Stat({ title, value }: any) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}