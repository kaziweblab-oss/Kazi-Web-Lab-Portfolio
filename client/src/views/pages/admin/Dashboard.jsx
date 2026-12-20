import { RecentProject } from "../../components/common/recentProject.section";
import { TechnologiesSection } from "../../components/technology/technology.section";

export const AdminDashboard = () => {
  return (
    <section className="p-[40px_20px] flex flex-col gap-15 ">
      <TechnologiesSection />
      <RecentProject />
    </section>
  );
};
