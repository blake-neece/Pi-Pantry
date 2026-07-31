import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import SystemStatus from "./pages/SystemStatus";
import About from "./pages/About";

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">Pi Pantry</div>
        <nav className="navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : undefined)}>
            Home
          </NavLink>
          <NavLink to="/status" className={({ isActive }) => (isActive ? "active" : undefined)}>
            System Status
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : undefined)}>
            About
          </NavLink>
        </nav>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/status" element={<SystemStatus />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}
