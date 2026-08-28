// การ์ดหน้า Home / User / Admin
// ใช้สลับ User section กับ Admin section
function RoleCards({ setCurrentView, active }) {
  return (
    <div className="role-cards">
      <button
        className={active === "user" ? "role-card active" : "role-card"}
        onClick={() => setCurrentView("user")}
      >
        User Home Section
      </button>
      <button
        className={active === "admin" ? "role-card active" : "role-card"}
        onClick={() => setCurrentView("admin")}
      >
        Admin Home Section
      </button>
    </div>
  );
}

export default RoleCards;
