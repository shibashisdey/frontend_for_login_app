// src/pages/AdminUsers.jsx
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { getAllUsers, updateUserProfile } from "../api/auth";
import UserEdit from "../components/admin/UserEdit";

export default function AdminUsers() {
  const { accessToken } = useAuth();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [error, setError] = useState("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10); // Reverted to 10
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!accessToken) return;
    getAllUsers(accessToken)
      .then((data) => {
        const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
        setUsers(sorted);
      })
      .catch(() => setUsers([]));
  }, [accessToken]);

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setError("");
  };

  const handleUpdate = async (updatedData) => {
    try {
      await updateUserProfile(accessToken, selectedUser.id, updatedData);
      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u.id === selectedUser.id ? { ...u, ...updatedData } : u
        )
      );
      setSelectedUser(null);
    } catch (err) {
      setError("Failed to update user.");
    }
  };

  // Filter users based on search term
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get current users for pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(filteredUsers.length / itemsPerPage); i++) {
    pageNumbers.push(i);
  }

  // Reset current page when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">All Users</h2>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-primary text-white">
              User List
            </div>
            <div className="card-body">
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              {filteredUsers.length === 0 ? (
                <p>No users found matching your search.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped table-hover">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentUsers.map((u) => (
                        <tr
                          key={u.id}
                          onClick={() => handleSelectUser(u)}
                          className={selectedUser?.id === u.id ? "table-primary" : ""}
                          style={{ cursor: "pointer" }}
                          title="Click to edit details"
                        >
                          <td>{u.name}</td>
                          <td>{u.email}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            {filteredUsers.length > itemsPerPage && (
              <div className="card-footer">
                <nav>
                  <ul className="pagination justify-content-center mb-0">
                    {pageNumbers.map((number) => (
                      <li key={number} className={`page-item ${currentPage === number ? "active" : ""}`}>
                        <a onClick={() => paginate(number)} href="#!" className="page-link">
                          {number}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            )}
          </div>
        </div>
        <div className="col-md-6">
          {selectedUser && (
            <div className="card">
              <div className="card-header bg-info text-white">
                Edit User
              </div>
              <div className="card-body">
                <UserEdit
                  user={selectedUser}
                  onUpdate={handleUpdate}
                  onCancel={() => setSelectedUser(null)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
