"use client";

import { useState } from "react";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProfileSettingsSheet } from "@/components/dashboard/profile-settings-sheet";
import Image from "next/image";

export function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <a href="#" className="flex items-center gap-2 text-lg font-semibold md:text-base">
          <Shield className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold">SheGuardian</h1>
        </a>
        <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
          <div className="ml-auto flex-1 sm:flex-initial">
          </div>
          <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setIsSheetOpen(true)}>
            <Avatar>
               <Image src="https://picsum.photos/id/1005/100/100" width={36} height={36} alt="User" data-ai-hint="profile person"/>
              <AvatarFallback>UN</AvatarFallback>
            </Avatar>
             <span className="sr-only">Toggle user menu</span>
          </Button>
        </div>
      </header>
      <ProfileSettingsSheet open={isSheetOpen} onOpenChange={setIsSheetOpen} />
    </>
  );
}
