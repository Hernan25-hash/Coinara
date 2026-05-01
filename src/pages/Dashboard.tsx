import UserHeader from "../components/dashboard/UserHeader";
import StatsCards from "../components/dashboard/StatsCards";
import Portfolio from "../components/dashboard/Portfolio";
import Activity from "../components/dashboard/Activity";
import ChartBox from "../components/dashboard/ChartBox";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <UserHeader />

      <StatsCards />

      <Portfolio />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Activity />
        <ChartBox />
      </div>
    </div>
  );
}
