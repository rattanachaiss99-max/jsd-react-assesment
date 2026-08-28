// ฟอร์มสร้าง + ตาราง + ลบ
import { useState } from "react";
import RoleCards from "./RoleCards.jsx";
import { useApp } from "../context/AppContext.jsx";

function AdminView() {
  // ดึงจาก Context
  const { members, addMember, removeMember, setCurrentView } = useApp();
  // ⭐ state ฟอร์ม: เก็บค่า input 3 ช่อง (ตรงตาม API)
  const [form, setForm] = useState({ name: "", lastname: "", position: "" });
  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  // ⭐ POST สร้าง user แล้วเคลียร์ฟอร์ม
  const handleSave = async () => {
    if (!form.name && !form.lastname && !form.position) return;
    await addMember(form);
    setForm({ name: "", lastname: "", position: "" });
  };

  return (
    <div className="view">
      <h1 className="title">
        Generation Thailand
        <br />
        Home - Admin Section
      </h1>
      <RoleCards setCurrentView={setCurrentView} active="admin" />

      <div className="create-form">
        <p className="form-heading">สร้างผู้ใช้ที่นี่</p>
        <div className="form-row">
          <input
            placeholder="Name"
            value={form.name}
            onChange={handleChange("name")}
          />
          <input
            placeholder="Last Name"
            value={form.lastname}
            onChange={handleChange("lastname")}
          />
          <input
            placeholder="Position"
            value={form.position}
            onChange={handleChange("position")}
          />
          <button className="save-btn" onClick={handleSave}>
            บันทึก
          </button>
        </div>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Last Name</th>
            <th>Position</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {members.length === 0 ? (
            <tr>
              <td colSpan={4} className="empty-cell">
                ยังไม่มีรายชื่อ
              </td>
            </tr>
          ) : (
            members.map((m) => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.lastname}</td>
                <td>{m.position}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => removeMember(m.id)}
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminView;
