import { ChartAreaInteractive } from "@/components/chart-area-interactive";

import { SectionCards } from "@/components/section-cards";
import { QuickStats } from "@/components/quick-stats";
import { OrdersOverview } from "@/components/orders-overview";
import { QuickLinks } from "@/components/quick-links";
export default function Page() {
  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-row items-center justify-between mb-5">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </div>
      <div className="flex flex-col gap-4 md:gap-6">
        <QuickStats />
        <OrdersOverview />
        <QuickLinks />
        <SectionCards />
        <ChartAreaInteractive />
      </div>
    </div>
  );
}
