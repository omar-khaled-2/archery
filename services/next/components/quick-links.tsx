import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const links = [
  { title: "Add Product", href: "/products/add" },
  { title: "View Orders", href: "/orders" },
  { title: "Manage Stock", href: "/inventory" },
];

export const QuickLinks: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Links</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-4">
        {links.map((link, index) => (
          <Button key={index} variant="outline" asChild>
            <a href={link.href}>{link.title}</a>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
};
