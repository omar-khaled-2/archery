import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  User,
} from "lucide-react";
import { getCurrentUser } from "../action";
import { AccountSidebar } from "@/components/account-sidebar";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export default async function AccountPage({ children }: LayoutProps<never>) {
  const user = await getCurrentUser();

  return (
    <div>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 space-y-4">
            <Card className="bg-transparnet border-none shadow-none">
              <CardContent className="">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      {user?.firstName} {user?.lastName}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Member since {user?.created_at.getFullYear()}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center"></div>
              </CardContent>
            </Card>

            <AccountSidebar />
          </div>

  
          <div className="flex-1">{children}</div>
        </div>
      </div>
    </div>
  );
}
