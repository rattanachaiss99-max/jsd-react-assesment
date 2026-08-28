import Header from "./components/Header.jsx";
import HomeView from "./components/HomeView.jsx";
import UserView from "./components/UserView.jsx";
import AdminView from "./components/AdminView.jsx";
import OwnerView from "./components/OwnerView.jsx";
import { useApp } from "./context/AppContext.jsx";
import "./index.css";

function App() {
  //state จาก Context แทน props
  const { currentView, loading, error } = useApp();

  return (
    <div className="app">
      <Header />

      <main className="content">
        {loading && <p className="status">กำลังโหลดรายชื่อ…</p>}
        {error && <p className="status error">เกิดข้อผิดพลาด: {error}</p>}

        {currentView === "home" && <HomeView />}
        {currentView === "user" && <UserView />}
        {currentView === "admin" && <AdminView />}
        {currentView === "owner" && <OwnerView />}
      </main>
    </div>
  );
}

export default App;
