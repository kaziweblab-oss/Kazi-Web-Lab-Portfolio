import { RecentProject } from "../../components/common/recentProject.section";
import { Technologies } from "../../components/common/technology.section";

export const AdminDashboard = () => {
  return (
    <section className="p-[40px_20px] flex flex-col gap-15 ">
      <Technologies />
      <RecentProject />
    </section>
  );
};
