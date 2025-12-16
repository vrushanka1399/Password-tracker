import logo from './logo.svg';
import './App.css';
import { useContext } from "react";
import PasswordProvider, {
  PasswordContext,
} from "./context/PasswordContext";
import Header from "./components/Header";
import PasswordList from "./components/PasswordList";
import PasswordModal from "./components/PasswordModal";

function AppContent() {
  const { showModal } = useContext(PasswordContext);

  return (
    <>
      <Header />
      <PasswordList />
      {showModal && <PasswordModal />}
    </>
  );
}

export default function App() {
  return (
    <PasswordProvider>
      <AppContent />
    </PasswordProvider>
  );
}