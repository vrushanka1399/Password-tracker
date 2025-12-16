import { useContext } from "react";
import { PasswordContext } from "../context/PasswordContext";
import PasswordItem from "./PasswordItem";

export default function PasswordList() {
  const { passwords, search } = useContext(PasswordContext);

  const filtered = passwords.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="list">
      <h3>All Passwords</h3>

      {filtered.map((item) => (
        <PasswordItem key={item.id} item={item} />
      ))}
    </div>
  );
}