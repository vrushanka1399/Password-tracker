import { useContext } from "react";
import { PasswordContext } from "../context/PasswordContext";

export default function PasswordItem({ item }) {
  const { deletePassword, setEditingItem, setShowModal } =
    useContext(PasswordContext);

  function editHandler() {
    setEditingItem(item);
    setShowModal(true);
  }

  return (
    <div className="password-card">
      <p>
        <strong>{item.title}</strong> — {item.password}
      </p>

      <div>
        <button onClick={() => deletePassword(item.id)}>Delete</button>
        <button onClick={editHandler}>Edit</button>
      </div>
    </div>
  );
}