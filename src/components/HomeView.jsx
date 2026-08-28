// Home / Role Selection
import RoleCards from "./RoleCards.jsx";
import { useApp } from "../context/AppContext.jsx";

function HomeView() {
  const { setCurrentView } = useApp();

  return (
    <div className="view">
      <h1 className="title">
        Generation Thailand
        <br />
        React - Assessment
      </h1>
      <RoleCards setCurrentView={setCurrentView} active="home" />
    </div>
  );
}

export default HomeView;
