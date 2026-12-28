import { useEffect, useMemo, useState } from "react";
import { InviteUserModal } from "../components/InviteUserModal";
import { ManageUserModal } from "../components/ManageUserModal";
import { USER_ROLES, USER_STATUSES } from "../data/mockUsers";
import {
  deleteUser,
  fetchUsers,
  inviteUser,
  resendUserInvite,
  updateUser,
} from "../services/userService";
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

export function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [managedUser, setManagedUser] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let active = true;
    fetchUsers()
      .then((data) => {
        if (active) {
          setUsers(data);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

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

  const existingEmails = useMemo(
    () => users.map((user) => user.email.toLowerCase()),
    [users]
  );

  function showToast(message, tone = "success") {
    setToast({ message, tone });
  }

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedRole("ALL");
    setSelectedStatus("ALL");
  }

  async function handleInviteSubmit(payload) {
    const createdUser = await inviteUser(payload, users);
    setUsers((prev) => [createdUser, ...prev]);
    setIsInviteOpen(false);
    showToast(`Invitation sent to ${createdUser.email}.`);
  }

  async function handleSaveUser(userId, updates) {
    await updateUser(userId, updates);
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId ? { ...user, ...updates } : user
      )
    );
    const updatedName = managedUser?.fullName || "staff member";
    setManagedUser(null);
    showToast(`Updated account settings for ${updatedName}.`);
  }

  async function handleRemoveUser(user) {
    await deleteUser(user.id);
    setUsers((prev) => prev.filter((item) => item.id !== user.id));
    setManagedUser(null);
    showToast(`Removed ${user.fullName} from staff accounts.`, "info");
  }

  async function handleResendInvite(user) {
    await resendUserInvite(user);
    showToast(`Invitation resent to ${user.email}.`);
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
          onClick={() => setIsInviteOpen(true)}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            person_add
          </span>
          <span>Invite User</span>
        </button>
      </div>

      {/* Feedback Toast */}
      {toast && (
        <div
          className={`um-toast um-toast-${toast.tone}`}
          role="status"
          aria-live="polite"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            {toast.tone === "info" ? "info" : "check_circle"}
          </span>
          <span className="um-toast-message">{toast.message}</span>
          <button
            type="button"
            className="um-toast-close"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}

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
        {isLoading ? (
          <div className="um-empty-state" role="status">
            <p className="um-empty-desc">Loading staff accounts...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="um-empty-state" role="status">
            <div className="um-empty-icon" aria-hidden="true">
              <span className="material-symbols-outlined">person_search</span>
            </div>
            <h2 className="um-empty-title">No matching staff accounts</h2>
            <p className="um-empty-desc">
              Try adjusting your search query or clearing the role and status
              filters.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                className="um-btn-secondary"
                onClick={handleResetFilters}
              >
                Reset filters
              </button>
            )}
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
                      <div className="um-row-actions">
                        {user.status === "Pending" && (
                          <button
                            type="button"
                            className="um-action-btn"
                            onClick={() => handleResendInvite(user)}
                          >
                            Resend Invite
                          </button>
                        )}
                        <button
                          type="button"
                          className={`um-action-btn ${user.status === "Pending" ? "um-action-secondary" : ""}`}
                          onClick={() => setManagedUser(user)}
                        >
                          Manage
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {isInviteOpen && (
        <InviteUserModal
          existingEmails={existingEmails}
          onClose={() => setIsInviteOpen(false)}
          onInvite={handleInviteSubmit}
        />
      )}

      {managedUser && (
        <ManageUserModal
          user={managedUser}
          onClose={() => setManagedUser(null)}
          onSave={handleSaveUser}
          onRemove={handleRemoveUser}
        />
      )}
    </div>
  );
}

export default UserManagementPage;
