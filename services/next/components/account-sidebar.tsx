"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  LogOut,
} from "lucide-react";

interface NavLink {
  href: string;
  label: string;
  icon: React.ReactNode;
  destructive?: boolean;
}

export function AccountSidebar() {
  const pathname = usePathname();

  const links: NavLink[] = [
    { href: "/account", label: "Profile", icon: <User className="w-4 h-4 mr-2" /> },
    { href: "/account/orders", label: "Orders", icon: <Package className="w-4 h-4 mr-2" /> },
    { href: "/account/wishlist", label: "Wishlist", icon: <Heart className="w-4 h-4 mr-2" /> },
    { href: "/account/addresses", label: "Addresses", icon: <MapPin className="w-4 h-4 mr-2" /> },
    { href: "/account/payment", label: "Payment Methods", icon: <CreditCard className="w-4 h-4 mr-2" /> },
    { href: "/account/settings", label: "Settings", icon: <Settings className="w-4 h-4 mr-2" /> },
  ];

  return (
    <nav className="space-y-2">
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Button
            key={link.href}
            variant={isActive ? "default" : "ghost"}
            className={`w-full justify-start ${link.destructive ? "text-destructive hover:text-destructive" : ""}`}
            asChild
          >
            <Link replace href={link.href}>
              {link.icon}
              {link.label}
            </Link>
          </Button>
        );
      })}

      <Separator />

      <Button
        variant="ghost"
        className="w-full justify-start text-destructive hover:text-destructive"
      >
        <LogOut className="w-4 h-4 mr-2" />
        Sign Out
      </Button>
    </nav>
  );
}
