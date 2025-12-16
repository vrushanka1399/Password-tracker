import { useContext, useEffect, useState } from "react";
import { PasswordContext } from "../context/PasswordContext";
import Modal from "../UI/Modal";

export default function PasswordModal() {
  const {
    addPassword,
    updatePassword,
    editingItem,
    setShowModal,
  } = useContext(PasswordContext);

  const [title, setTitle] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title);
      setPassword(editingItem.password);
    }
  }, [editingItem]);

  function passwordStrength() {
    if (password.length < 5) return "Weak password";
    if (password.length < 8) return "Medium password";
    return "Strong password";
  }

  function submitHandler(e) {
    e.preventDefault();

    if (editingItem) {
      updatePassword({ ...editingItem, title, password });
    } else {
      addPassword({
        id: Date.now(),
        title,
        password,
      });
    }

    setShowModal(false);
  }

  return (
    <Modal>
      <form onSubmit={submitHandler}>
        <h3>{editingItem ? "Update Password" : "Add Password"}</h3>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <p className="ai-text">{password && passwordStrength()}</p>

        <div className="modal-actions">
          <button className="primary-btn">
            {editingItem ? "Update" : "Add"}
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => setShowModal(false)}
          >
            X
          </button>
        </div>
      </form>
    </Modal>
  );
}
