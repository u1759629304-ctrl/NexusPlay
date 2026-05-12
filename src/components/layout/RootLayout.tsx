import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CookieBanner } from "../shared/CookieBanner";

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 font-sans text-slate-50">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
