import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const OrdersOverview: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily/Weekly Orders Overview</CardTitle>
      </CardHeader>
      <CardContent>{/* <BarChart data={data} /> */}</CardContent>
    </Card>
  );
};
