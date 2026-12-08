// import Home Page component Here
import { GetInTouchSection } from "../../components/getInTouch.section";
import { HomeHero } from "../../components/home/hero.section";
import { RecentProject } from "../../components/recentProject.section";
import { Technologies } from "../../components/technology.section";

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
