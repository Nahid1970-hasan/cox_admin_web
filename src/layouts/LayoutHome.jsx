import { Outlet } from "react-router-dom";
import { HomeNavbar } from "../components/home/HomeNavbar";
import { SiteFooter } from "../components/home/SiteFooter";

export default function LayoutHome() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      <HomeNavbar />
      <main style={{ flex: 1, width: "100%", padding: 0, margin: 0 }}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}