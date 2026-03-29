"use client";

import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("โหลดข้อมูลไม่ได้");
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="p-10 text-xl">Loading...</p>;
  }

  if (error) {
    return <p className="p-10 text-xl text-red-500">Error: {error}</p>;
  }

  return (
    <main className="min-h-screen bg-slate-900 p-10 text-white">
      <h1 className="mb-6 text-3xl font-bold">Users</h1>

      <input value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search..."
        className="mb-6 w-full rounded-lg bg-white/10 p-2"
        />

      <div className="grid gap-4">
        {users
          .filter((u) =>
            u.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((user) => (
            <div key={user.id}
            className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:scale-[1.02] hover:bg-white/10">

                <h2 className="text-lg font-semibold">{user.name}</h2>
                <p className="text-white/70">{user.email}</p>

            </div>
        ))}
      </div>
    </main>
  );
}