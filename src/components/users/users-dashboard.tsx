"use client";

import { useMemo, useState } from "react";
import { StatCard } from "./stat-card";
import { UserAvatar } from "./user-avatar";
import {
  buildDashboardStats,
  filterUsers,
  getDepartments,
  getFullName,
  sortUsers,
} from "@/lib/users";
import type { User, UserRole, UserSortKey, UserFilters } from "@/types/user";

type UsersDashboardProps = {
  users: User[];
};

const roles: Array<"all" | UserRole> = ["all", "admin", "moderator", "user"];
const sortOptions: Array<{ label: string; value: UserSortKey }> = [
  { label: "Name", value: "name" },
  { label: "Age", value: "age" },
  { label: "Department", value: "department" },
  { label: "Company", value: "company" },
];

export function UsersDashboard({ users }: UsersDashboardProps) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("all");
  const [role, setRole] = useState<"all" | UserRole>("all");
  const [sortKey, setSortKey] = useState<UserSortKey>("name");
  const [selectedUserId, setSelectedUserId] = useState(users[0]?.id);

  const stats = useMemo(() => buildDashboardStats(users), [users]);
  const departments = useMemo(() => getDepartments(users), [users]);
  const filteredUsers = useMemo(() => {
    const filters: UserFilters = { query, department, role };
    return sortUsers(filterUsers(users, filters), sortKey);
  }, [department, query, role, sortKey, users]);

  const selectedUser =
    filteredUsers.find((user) => user.id === selectedUserId) ?? filteredUsers[0] ?? users[0];

  return (
    <main className="dashboard-shell">
      <section className="hero" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">People operations</p>
          <h1 id="page-title">Users Dashboard</h1>
          <p>
            A compact control surface for scanning DummyJSON users by team, location, role, and
            company context.
          </p>
        </div>
        <div className="hero-summary" aria-label="Dataset summary">
          <strong>{filteredUsers.length}</strong>
          <span>visible of {stats.totalUsers}</span>
        </div>
      </section>

      <section className="stats-grid" aria-label="User metrics">
        <StatCard label="Users" value={stats.totalUsers} detail="Loaded from DummyJSON" />
        <StatCard label="Average age" value={stats.averageAge} detail="Rounded years" />
        <StatCard label="Departments" value={stats.departmentsCount} detail="Distinct teams" />
        <StatCard label="States" value={stats.statesCount} detail="Home locations" />
      </section>

      <section className="workspace">
        <aside className="inspector" aria-label="Selected user profile">
          {selectedUser ? <UserInspector user={selectedUser} /> : <EmptyInspector />}
        </aside>

        <section className="directory" aria-labelledby="directory-title">
          <div className="directory-header">
            <div>
              <p className="eyebrow">Directory</p>
              <h2 id="directory-title">Team index</h2>
            </div>
            <span className="result-count">{filteredUsers.length} results</span>
          </div>

          <div className="controls" aria-label="Directory controls">
            <label className="search-control">
              <span>Search</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Name, email, company, city..."
              />
            </label>

            <label>
              <span>Department</span>
              <select value={department} onChange={(event) => setDepartment(event.target.value)}>
                <option value="all">All departments</option>
                {departments.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Role</span>
              <select value={role} onChange={(event) => setRole(event.target.value as UserRole)}>
                {roles.map((item) => (
                  <option key={item} value={item}>
                    {item === "all" ? "All roles" : item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Sort</span>
              <select
                value={sortKey}
                onChange={(event) => setSortKey(event.target.value as UserSortKey)}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="users-list" role="list">
            {filteredUsers.map((user) => (
              <button
                className={user.id === selectedUser.id ? "user-row selected" : "user-row"}
                key={user.id}
                type="button"
                onClick={() => setSelectedUserId(user.id)}
                role="listitem"
              >
                <UserAvatar user={user} />
                <span className="user-main">
                  <strong>{getFullName(user)}</strong>
                  <small>{user.company.title}</small>
                </span>
                <span className="user-meta">
                  <span>{user.company.department}</span>
                  <small>{user.address.state}</small>
                </span>
                <span className={`role-pill ${user.role}`}>{user.role}</span>
              </button>
            ))}
          </div>

          {filteredUsers.length === 0 ? (
            <div className="empty-state">
              <h3>No users match these filters</h3>
              <p>Clear the search or choose a broader department and role.</p>
            </div>
          ) : null}
        </section>
      </section>
    </main>
  );
}

function UserInspector({ user }: { user: User }) {
  return (
    <div className="inspector-content">
      <UserAvatar user={user} size={96} />
      <div>
        <p className="eyebrow">{user.company.department}</p>
        <h2>{getFullName(user)}</h2>
        <p>{user.company.title}</p>
      </div>

      <dl className="profile-grid">
        <div>
          <dt>Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{user.phone}</dd>
        </div>
        <div>
          <dt>Company</dt>
          <dd>{user.company.name}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>
            {user.address.city}, {user.address.state}
          </dd>
        </div>
        <div>
          <dt>Age</dt>
          <dd>{user.age}</dd>
        </div>
        <div>
          <dt>University</dt>
          <dd>{user.university}</dd>
        </div>
      </dl>
    </div>
  );
}

function EmptyInspector() {
  return (
    <div className="inspector-content">
      <h2>No profile selected</h2>
      <p>Choose a user from the directory to inspect contact and company details.</p>
    </div>
  );
}
