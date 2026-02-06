import { Outlet } from "react-router";
import { Sidebar } from "~/components/Sidebar";

export default function DashboardLayout() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-white p-8">
        {/* This Outlet is where your page content will appear */}
        <Outlet />
      </main>
    </div>
  );
}