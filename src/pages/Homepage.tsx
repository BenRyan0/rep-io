import { HomeBarChart } from "@/components/charts/HomeBarChart";
import { HomeLineChart } from "@/components/charts/HomeLineChart";
import { HomepageChart } from "@/components/charts/HomepageChart";
import { HomeRadarChart } from "@/components/charts/HomeRadarChart";
import { HomeRadialChart } from "@/components/charts/HomeRadialChart";
const Homepage = () => {
  return (
    <div className="h-full w-full p-7">
      <div className="w-full">
        <HomepageChart />
        <div className="py-3 flex justify-between gap-4">
          <div className="w-full max-w-md  border-r">
            <HomeBarChart />
          </div>
          <div className="w-full max-w-md border-r">
            <HomeRadarChart />
          </div>
          <div className="w-full max-w-md">
            <HomeLineChart />
          </div>
          <div className="w-full max-w-md">
            <HomeRadialChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
