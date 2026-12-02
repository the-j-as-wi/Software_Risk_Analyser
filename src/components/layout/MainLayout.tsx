
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function MainLayout() {
  return (
    <div className="min-h-screen bg-[#F5F7FC]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="min-h-screen pl-64">
        <Topbar />

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
