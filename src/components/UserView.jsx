// User Section — โชว์ตาราง Table 1
import RoleCards from "./RoleCards.jsx";
import { useApp } from "../context/AppContext.jsx";

function UserView() {
  const { members, setCurrentView } = useApp();

  return (
    <div className="view">
      <h1 className="title">
        Generation Thailand
        <br />
        Home - User Section
      </h1>
      <RoleCards setCurrentView={setCurrentView} active="user" />

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Last Name</th>
            <th>Position</th>
          </tr>
        </thead>
        <tbody>
          {members.length === 0 ? (
            <tr>
              <td colSpan={3} className="empty-cell">
                ยังไม่มีรายชื่อ
              </td>
            </tr>
          ) : (
            members.map((m) => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.lastname}</td>
                <td>{m.position}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserView;
