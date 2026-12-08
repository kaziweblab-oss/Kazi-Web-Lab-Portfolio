import { Outlet } from "react-router-dom";
import { AdminNav } from "./admin.nav";
import { AdminFooter } from "./admin.footer";
import { ScrollToTop } from "../../../utils/scrollToTop";

export const AdminLayout = () => {
  return (
    <section className="bg-[rgba(15,23,42,0.95)] text-white text-lg md:text-xl lg:text-2xl  ">
      <ScrollToTop />
      <AdminNav />
      <div
        className="min-h-screen font-[Roboto,sans-serif] bg-[rgba(15,23,42,0.95)]
          shadow-2xl border-b-2 border-[rgb(100,118,258,0.1)] p-[5%] "
      >
        <Outlet />
      </div>
      <AdminFooter />
    </section>
  );
};
