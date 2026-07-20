import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar/Navbar";

import "./MainLayout.css";

const MainLayout = () => {
  return (
    <div className="layout">
      <Navbar />

      <main className="layout-content">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;