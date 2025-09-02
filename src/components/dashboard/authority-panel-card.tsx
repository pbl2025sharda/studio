"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BellRing, CheckCircle, ShieldAlert } from "lucide-react";
import { useSos } from "@/contexts/sos-context";

const authorities = [
  {
    name: "Local Police Department",
    icon: <ShieldAlert className="h-6 w-6 text-blue-500" />,
  },
  {
    name: "Fire Department",
    icon: <BellRing className="h-6 w-6 text-red-500" />,
  },
  {
    name: "National Women's Helpline",
    icon: <BellRing className="h-6 w-6 text-purple-500" />,
  },
];

export function AuthorityPanelCard() {
  const { isSosActive } = useSos();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldAlert className="h-6 w-6" />
          Authority Notification Panel
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm text-muted-foreground">
          In an emergency, relevant authorities are automatically notified.
        </p>
        <div className="space-y-4">
          {authorities.map((authority, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border">
                  <AvatarFallback>{authority.icon}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{authority.name}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                {isSosActive ? (
                  <>
                    <CheckCircle className="h-5 w-5 text-green-500 animate-pulse" />
                    <span>Notified</span>
                  </>
                ) : (
                  <span>Standing by</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
