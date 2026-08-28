// Nav บนสุด: Home / Owner
// currentView + setCurrentView จาก Context
import { useApp } from "../context/AppContext.jsx";

function Header() {
  const { currentView, setCurrentView } = useApp();

  return (
    <nav className="header">
      <button
        className={currentView === "home" ? "nav-link active" : "nav-link"}
        onClick={() => setCurrentView("home")}
      >
        Home
      </button>
      <button
        className={currentView === "owner" ? "nav-link active" : "nav-link"}
        onClick={() => setCurrentView("owner")}
      >
        Owner
      </button>
    </nav>
  );
}

export default Header;
