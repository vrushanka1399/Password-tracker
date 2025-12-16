import { createContext, useState } from "react";

export const PasswordContext = createContext();

export default function PasswordProvider({ children }) {
  const [passwords, setPasswords] = useState([]);
  const [search, setSearch] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [showModal, setShowModal] = useState(false);

  function addPassword(item) {
    setPasswords((prev) => [...prev, item]);
  }

  function deletePassword(id) {
    setPasswords((prev) => prev.filter((p) => p.id !== id));
  }

  function updatePassword(updatedItem) {
    setPasswords((prev) =>
      prev.map((p) => (p.id === updatedItem.id ? updatedItem : p))
    );
  }

  return (
    <PasswordContext.Provider
      value={{
        passwords,
        search,
        setSearch,
        addPassword,
        deletePassword,
        updatePassword,
        editingItem,
        setEditingItem,
        showModal,
        setShowModal,
      }}
    >
      {children}
    </PasswordContext.Provider>
  );
}