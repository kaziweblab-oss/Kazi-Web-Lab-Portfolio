// import Home Page component Here
import { GetInTouchSection } from "../../components/common/getInTouch.section";
import { HomeHero } from "../../components/home/hero.section";
import { RecentProject } from "../../components/common/recentProject.section";
import { Technologies } from "../../components/common/technology.section";

export const HomePage = () => {
  return (
    <>
      <div className="flex flex-col gap-15 ">
        <HomeHero />
        <Technologies />
        <RecentProject />
        <GetInTouchSection />
      </div>
    </>
  );
};
