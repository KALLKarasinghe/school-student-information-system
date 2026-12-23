import { useState } from "react";
import { MOCK_USERS } from "../data/mockUsers";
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
 * User Management page — Part 1:
 * Core School Hub header and responsive Staff & System Accounts table.
 * (Search/filters and Invite/Manage modals will be added in upcoming commits.)
 */
export function UserManagementPage() {
  const [users] = useState(MOCK_USERS);

  return (
    <div className="um-page">
      {/* Page Header */}
      <div className="um-header">
        <div>
          <h1 className="um-title">Staff &amp; System Accounts</h1>
          <p className="um-subtitle">
            <span className="um-count">{users.length}</span> registered staff
            accounts · Role-based permissions managed via Django REST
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

      {/* Staff Accounts Table */}
      <section className="um-table-card" aria-label="Staff and system accounts">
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
              {users.map((user) => (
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
      </section>
    </div>
  );
}

export default UserManagementPage;
