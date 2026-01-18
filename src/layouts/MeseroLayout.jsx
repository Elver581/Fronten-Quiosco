import { Outlet } from "react-router-dom";
import SidebarMesero from "../components/SidebarMesero";

export default function MeseroLayout() {
  return (
    <div className="flex min-h-screen">
      <SidebarMesero />
      <main className="flex-1 p-6">
        <Outlet/>
      </main>
    </div>
  );
}
