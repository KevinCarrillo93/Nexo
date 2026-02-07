import { LastCustomers } from "@/app/(routes)/components/LastCustomers";
import { CardSummary } from "./components/CardSummary/CardSummary";
import { BookOpenCheck, UserRound, Waypoints } from "lucide-react";
import { SalesDistributors } from "@/app/(routes)/components/SalesDistributors";
import { TotalSuscribers } from "@/app/(routes)/components/TotalSuscribers/TotalSuscribers";
import { ListIntegrations } from "@/app/(routes)/components/ListIntegrations";

export default function Home() {
  return (
    <div>
      <h2 className="text-2xl mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-x-20">
        <CardSummary
          icon={UserRound}
          total="12.450"
          average={15}
          title="Companies Created"
          tooltipText="See all the companies created"
        />
        <CardSummary
          icon={Waypoints}
          total="85.5%"
          average={80}
          title="Total Revenue"
          tooltipText="See all the summary"
        />
        <CardSummary
          icon={BookOpenCheck}
          total="363,95€"
          average={30}
          title="Bounce Rate"
          tooltipText="See all the bounce rate"
        />
      </div>
      <div className="grid grid-cols-2 xl:grid-cols-2 md:gap-x-10 mt-12">
        <LastCustomers />
        <SalesDistributors />
      </div>
      <div className="flex-col md:gap-x-10 xl:flex xl:flex-row gap-y-4 md:gap-y-0 mt-12 md:mb-10 justify-center">
        <TotalSuscribers />
        <ListIntegrations />
      </div>
    </div>
  );
}
