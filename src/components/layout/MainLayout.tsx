import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Chatbot from "../chatbot/Chatbot";
function MainLayout() {
  return (
    <div className="min-h-screen bg-[#F5F7FC]">
      <Sidebar />

      <div className="min-h-screen pl-64">
        <Topbar />

        <main className="p-8">
          <Outlet />
        </main>
      </div>

      <Chatbot />
    </div>
  );
}

export default MainLayout;