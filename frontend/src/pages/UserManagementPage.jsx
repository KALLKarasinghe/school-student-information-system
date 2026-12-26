import { useMemo, useState } from "react";
import { MOCK_USERS, USER_ROLES, USER_STATUSES } from "../data/mockUsers";
import "./UserManagementPage.css";

function getRoleTone(role) {
  switch (role) {
    case "Principal / Admin":
      return "primary";
    case "Data Entry Clerk":
      return "info";
    default:
      return "secondary";
  }
}

function getStatusTone(status) {
  switch (status) {
    case "Active":
      return "success";
    case "Pending":
      return "warning";
    default:
      return "neutral";
  }
}

/**
 * User Management page:
 * - Part 1: School Hub header and responsive Staff & System Accounts table
 * - Part 2: Live search (name/email), Role & Status filters, and empty state
 * (Invite/Manage modals & Resend Invite feedback will be added in Part 3.)
 */
export function UserManagementPage() {
  const [users] = useState(MOCK_USERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedRole !== "ALL" ||
    selectedStatus !== "ALL";

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return users.filter((user) => {
      const matchesQuery =
        !query ||
        user.fullName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);

      const matchesRole =
        selectedRole === "ALL" || user.role === selectedRole;

      const matchesStatus =
        selectedStatus === "ALL" || user.status === selectedStatus;

      return matchesQuery && matchesRole && matchesStatus;
    });
  }, [users, searchQuery, selectedRole, selectedStatus]);

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedRole("ALL");
    setSelectedStatus("ALL");
  }

  return (
    <div className="um-page">
      {/* Page Header */}
      <div className="um-header">
        <div>
          <h1 className="um-title">Staff &amp; System Accounts</h1>
          <p className="um-subtitle">
            {hasActiveFilters ? (
              <>
                Showing <span className="um-count">{filteredUsers.length}</span>{" "}
                of <span className="um-count">{users.length}</span> staff
                accounts
              </>
            ) : (
              <>
                <span className="um-count">{users.length}</span> registered
                staff accounts
              </>
            )}{" "}
            · Role-based permissions managed via Django REST
          </p>
        </div>

        <button
          type="button"
          className="um-btn-primary"
          disabled
          title="Invite User modal coming in Part 3"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            person_add
          </span>
          <span>Invite User</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <section className="um-filter-card" aria-label="Filter staff accounts">
        <div className="um-search-wrapper">
          <span
            className="material-symbols-outlined um-search-icon"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            className="um-search-input"
            placeholder="Search staff by name or email..."
            aria-label="Search staff by name or email"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="um-search-clear"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          )}
        </div>

        <div className="um-filter-controls">
          <select
            className="um-select"
            aria-label="Filter by role"
            value={selectedRole}
            onChange={(event) => setSelectedRole(event.target.value)}
          >
            <option value="ALL">All Roles</option>
            {USER_ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          <select
            className="um-select"
            aria-label="Filter by account status"
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
          >
            <option value="ALL">All Statuses</option>
            {USER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="um-btn-ghost"
              onClick={handleResetFilters}
            >
              Clear filters
            </button>
          )}
        </div>
      </section>

      {/* Staff Accounts Table */}
      <section className="um-table-card" aria-label="Staff and system accounts">
        {filteredUsers.length === 0 ? (
          <div className="um-empty-state" role="status">
            <div className="um-empty-icon" aria-hidden="true">
              <span className="material-symbols-outlined">person_search</span>
            </div>
            <h2 className="um-empty-title">No matching staff accounts</h2>
            <p className="um-empty-desc">
              Try adjusting your search query or clearing the role and status
              filters.
            </p>
            <button
              type="button"
              className="um-btn-secondary"
              onClick={handleResetFilters}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="um-table-scroll">
            <table className="um-table">
              <thead>
                <tr>
                  <th scope="col">User</th>
                  <th scope="col">Role</th>
                  <th scope="col">Last Login</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="um-col-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="um-row">
                    <td>
                      <div className="um-user-cell">
                        <span
                          className={`um-avatar um-tone-${user.avatarTone}`}
                          aria-hidden="true"
                        >
                          {user.initials}
                        </span>
                        <div className="um-user-info">
                          <p className="um-user-name">{user.fullName}</p>
                          <p className="um-user-email">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`um-pill um-tone-${getRoleTone(user.role)}`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="um-last-login">{user.lastLogin}</td>
                    <td>
                      <span
                        className={`um-pill um-status-${getStatusTone(user.status)}`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="um-col-right">
                      <button
                        type="button"
                        className="um-action-btn"
                        disabled
                        title="Interactive actions coming in Part 3"
                      >
                        {user.status === "Pending" ? "Resend Invite" : "Manage"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default UserManagementPage;
