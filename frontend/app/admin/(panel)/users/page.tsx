"use client";

import { useState } from "react";
import { Plus, Edit3, KeyRound, ShieldCheck, X } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import type { AdminRole, AdminUser } from "@/lib/admin/types";

const ROLES: AdminRole[] = [
  "Super Admin",
  "Catalog Manager",
  "Inventory Staff",
  "Pricing Analyst",
];

export default function AdminUsersPage() {
  const { adminUsers, addAdminUser, updateAdminUser, resetAdminPassword } =
    useAdmin();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminUser | null>(null);
  const [resetTarget, setResetTarget] = useState<AdminUser | null>(null);
  const [toggleTarget, setToggleTarget] = useState<AdminUser | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AdminRole>("Catalog Manager");
  const [active, setActive] = useState(true);

  const openAdd = () => {
    setEditing(null);
    setName("");
    setEmail("");
    setRole("Catalog Manager");
    setActive(true);
    setModalOpen(true);
  };

  const openEdit = (user: AdminUser) => {
    setEditing(user);
    setName(user.name);
    setEmail(user.email);
    setRole(user.role);
    setActive(user.active);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    if (editing) {
      updateAdminUser(editing.id, {
        name: name.trim(),
        email: email.trim(),
        role,
        active,
      });
    } else {
      addAdminUser({
        name: name.trim(),
        email: email.trim(),
        role,
        active,
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#3B6486]">
            Access Control
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
            Admin User Management
          </h1>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-xl bg-[#3B6486] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#2D4F6C] transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Create Admin Account</span>
        </button>
      </div>

      {/* Super Admin Notice */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 flex items-center gap-3 text-xs sm:text-sm text-neutral-600 shadow-xs">
        <ShieldCheck className="h-5 w-5 text-[#3B6486] shrink-0" />
        <span>
          Super Admin view (Demo State): Role permissions and password resets
          are simulated locally until connected to backend authentication.
        </span>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-[#F8FAFC] text-[11px] font-extrabold uppercase tracking-wider text-neutral-500">
                <th className="py-3.5 px-4">Staff Member</th>
                <th className="py-3.5 px-4">Assigned Role</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Last Login</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {adminUsers.map((user) => (
                <tr key={user.id} className="hover:bg-[#F8FAFC]/70">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E293B] text-xs font-extrabold text-[#3B6486] shrink-0">
                        {user.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-[#1E293B]">{user.name}</p>
                        <p className="text-xs text-neutral-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={user.role}
                      onChange={(e) =>
                        updateAdminUser(user.id, {
                          role: e.target.value as AdminRole,
                        })
                      }
                      aria-label={`Role for ${user.name}`}
                      className="h-9 rounded-lg border border-neutral-200 bg-[#F8FAFC] px-2.5 text-xs font-bold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => setToggleTarget(user)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                        user.active
                          ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          : "bg-red-50 text-red-600 hover:bg-red-100"
                      }`}
                    >
                      {user.active ? "Active" : "Disabled"}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-neutral-500 whitespace-nowrap">
                    {user.lastLogin}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(user)}
                        aria-label={`Edit ${user.name}`}
                        className="rounded-lg border border-neutral-200 bg-white p-2 text-neutral-700 hover:border-[#3B6486] hover:text-[#3B6486] cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setResetTarget(user)}
                        aria-label={`Reset password for ${user.name}`}
                        title="Reset password"
                        className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-bold text-[#1E293B] hover:border-[#3B6486] hover:text-[#3B6486] cursor-pointer"
                      >
                        <KeyRound className="h-3.5 w-3.5" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Staff Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
          />
          <form
            onSubmit={handleSave}
            className="relative z-10 w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl space-y-4 animate-card-pop"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h2 className="text-lg font-extrabold text-[#1E293B]">
                {editing ? "Edit Staff Details" : "Create Admin Account"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-neutral-400 hover:text-[#1E293B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Rohan Verma"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@nammatechmart.com"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as AdminRole)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center justify-between rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 py-2.5 cursor-pointer">
              <span className="text-sm font-bold text-[#1E293B]">
                Account Active
              </span>
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="h-4 w-4 accent-[#3B6486]"
              />
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-neutral-200 px-4 py-2 text-xs font-bold text-[#1E293B] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#3B6486] px-5 py-2 text-xs font-bold text-white hover:bg-[#2D4F6C] cursor-pointer"
              >
                {editing ? "Save Changes" : "Create Account"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Confirm Enable/Disable Account */}
      <ConfirmModal
        open={Boolean(toggleTarget)}
        title={
          toggleTarget?.active ? "Disable Staff Account?" : "Enable Staff Account?"
        }
        description={`Are you sure you want to ${
          toggleTarget?.active ? "disable" : "enable"
        } access for ${toggleTarget?.name ?? ""} (${toggleTarget?.email ?? ""})?`}
        confirmLabel={toggleTarget?.active ? "Disable Account" : "Enable Account"}
        tone={toggleTarget?.active ? "danger" : "warning"}
        onCancel={() => setToggleTarget(null)}
        onConfirm={() => {
          if (toggleTarget) {
            updateAdminUser(toggleTarget.id, { active: !toggleTarget.active });
            setToggleTarget(null);
          }
        }}
      />

      {/* Confirm Reset Password */}
      <ConfirmModal
        open={Boolean(resetTarget)}
        title="Reset Staff Password?"
        description={`Simulate sending a password reset link to ${
          resetTarget?.email ?? ""
        }? (Real email tokens will be sent by the backend auth service later.)`}
        confirmLabel="Send Reset Link"
        tone="warning"
        onCancel={() => setResetTarget(null)}
        onConfirm={() => {
          if (resetTarget) {
            resetAdminPassword(resetTarget.id);
            setResetTarget(null);
          }
        }}
      />
    </div>
  );
}
