import ReactDOM from "react-dom";

export default function Modal({ children }) {
  return ReactDOM.createPortal(
    <div className="backdrop">
      <div className="modal">{children}</div>
    </div>,
    document.getElementById("modal-root")
  );
}