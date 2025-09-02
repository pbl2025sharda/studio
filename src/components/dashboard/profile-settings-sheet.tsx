"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Image from "next/image";

interface ProfileSettingsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProfileSettingsSheet({ open, onOpenChange }: ProfileSettingsSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Profile & Settings</SheetTitle>
          <SheetDescription>
            Manage your profile, preferences, and emergency settings.
          </SheetDescription>
        </SheetHeader>
        <div className="py-6 space-y-6">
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

          <Separator />

          <div className="space-y-4">
            <h4 className="font-medium">My Role</h4>
            <RadioGroup defaultValue="user" className="flex gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="user" id="role-user" />
                <Label htmlFor="role-user">User</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="volunteer" id="role-volunteer" />
                <Label htmlFor="role-volunteer">Volunteer</Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-4">
            <h4 className="font-medium">Preferences</h4>
            <div className="flex items-center justify-between">
              <Label htmlFor="shake-alert">Auto-alert on shake</Label>
              <Switch id="shake-alert" />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="alert-sound">Alert sound</Label>
              <Switch id="alert-sound" defaultChecked />
            </div>
             <div className="flex items-center justify-between">
              <Label htmlFor="alert-vibration">Alert vibration</Label>
              <Switch id="alert-vibration" defaultChecked />
            </div>
          </div>

           <Separator />
           
          <div className="space-y-4">
            <h4 className="font-medium">Account</h4>
            <Button variant="outline" className="w-full">Manage Emergency Contacts</Button>
            <Button variant="destructive" className="w-full">Log Out</Button>
          </div>

        </div>
      </SheetContent>
    </Sheet>
  );
}
