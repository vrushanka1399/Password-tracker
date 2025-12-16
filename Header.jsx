import { useContext } from "react";
import { PasswordContext } from "../context/PasswordContext";

export default function Header() {
  const { passwords, setShowModal, setEditingItem, search, setSearch } =
    useContext(PasswordContext);

  function openAddModal() {
    setEditingItem(null);
    setShowModal(true);
  }

  return (
    <div className="header">
      <h1>Password Keeper</h1>
      <p>Total Passwords: {passwords.length}</p>

      <button className="primary-btn" onClick={openAddModal}>
        Add New Password
      </button>

      <div className="search-box">
        <label>Search:</label>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>
  );
}