"use client";

import { useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function Page() {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Mayu", email: "mayu@mail.com" },
    { id: 2, name: "Aira", email: "aira@mail.com" },
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editUserId, setEditUserId] = useState<number | null> (null)
  const [editingUser, setEditingUser] = useState<User | null>(null)

  function submitButton() {
    if (!name.trim() || !email.trim()) return;

    const newUser: User = {
        id: Date.now(),
        name,
        email,
    };

    setUsers([...users, newUser]);

    setName("");
    setEmail("");
  }

  function deleteUser(id: number) {
    setUsers(users.filter((user) => user.id !== id));
  }

  function updateUser() {
    if (!editingUser) return;

    setUsers(
        users.map((user) =>
            user.id === editingUser.id ? editingUser : user
        )
    );
      setEditingUser(null);
  }
  

  return (
    <main className="min-h-screen bg-slate-900 p-8 text-white">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-3xl font-bold">User Manager</h1>

        <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="grid gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="rounded-lg bg-white/10 p-3 outline-none"
            />

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="rounded-lg bg-white/10 p-3 outline-none"
            />

            <button
              onClick={submitButton}
              className="rounded-lg bg-white px-4 py-3 font-semibold text-slate-900">
              {editUserId !== null ? "Update User" : "Add User"}
            </button>
          </div>
        </div>

        <div className="grid gap-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div>
                <h2 className="text-lg font-semibold">{user.name}</h2>
                <p className="text-white/70">{user.email}</p>
              </div>
            
              <div className="flex gap-2">
                <button
                    onClick={() => setEditingUser(user)}
                    className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white"
                    >
                    Update
                </button>

                <button
                    onClick={() => deleteUser(user.id)}
                    className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white"
                    >
                    Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {editingUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-md rounded-2xl bg-slate-900 p-6 text-white shadow-xl">
                <h2 className="mb-4 text-xl font-bold">Edit User</h2>

                <input
                    value={editingUser.name}
                    onChange={(e) =>
                    setEditingUser({ ...editingUser, name: e.target.value })
                    }
                    className="mb-3 w-full rounded-lg bg-white/10 p-3"
                />

                <input
                    value={editingUser.email}
                    onChange={(e) =>
                    setEditingUser({ ...editingUser, email: e.target.value })
                    }
                    className="mb-4 w-full rounded-lg bg-white/10 p-3"
                />

                <div className="flex justify-end gap-2">
                    <button onClick={() => setEditingUser(null)} className="rounded-lg bg-white/10 px-4 py-2">
                        Cancel
                    </button>

                    <button onClick={() => updateUser()} className="rounded-lg bg-blue-500 px-4 py-2">
                        Save
                    </button>
                </div>
            </div>
        </div>
        )}
    </main>
  );
}