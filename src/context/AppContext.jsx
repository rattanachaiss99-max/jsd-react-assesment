// Context กล่องกลางเก็บ state ทั้งหมด
// แชร์ข้าม component โดยไม่ต้อง prop
import { createContext, useContext, useState, useEffect } from "react";
import { getMembers, createMember, deleteMember } from "../api";

const AppContext = createContext(null);

//ครอบทั้งแอปใน main.jsx
export function AppProvider({ children }) {
  // state กลางทั้งหมด
  const [currentView, setCurrentView] = useState("home");
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // โหลด members จาก API
  useEffect(() => {
    let active = true;
    getMembers()
      .then((data) => {
        if (active) {
          setMembers(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    }; //unmount
  }, []);

  // POST สร้างใหม่
  const addMember = async (form) => {
    const created = await createMember(form);
    setMembers((prev) => [...prev, created]);
  };

  // DELETE ตาม id
  const removeMember = async (id) => {
    await deleteMember(id);
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  // แชร์
  const value = {
    currentView,
    setCurrentView,
    members,
    loading,
    error,
    addMember,
    removeMember,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

//เรียกใช้ context
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp ต้องใช้ภายใต้ <AppProvider>");
  return ctx;
}
