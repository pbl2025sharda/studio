
"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";
import { ProfileSettingsSheet } from "./profile-settings-sheet";
import Image from "next/image";

export function ProfileCard() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User /> My Profile
          </CardTitle>
          <CardDescription>
            Your personal information and settings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <Image src="https://picsum.photos/id/1005/100/100" width={64} height={64} alt="User Name" data-ai-hint="profile person" />
              <AvatarFallback>UN</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-lg font-semibold">User Name</h3>
              <p className="text-sm text-muted-foreground">user.name@email.com</p>
            </div>
          </div>
          <Button className="mt-4 w-full" variant="outline" onClick={() => setIsSheetOpen(true)}>
            View Profile & Settings
          </Button>
        </CardContent>
      </Card>
      <ProfileSettingsSheet open={isSheetOpen} onOpenChange={setIsSheetOpen} />
    </>
  );
}
