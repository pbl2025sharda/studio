"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { type Contact } from "@/lib/types";
import { Users, PlusCircle } from "lucide-react";
import Image from "next/image";

const mockContacts: Contact[] = [
  { id: "1", name: "Mom", avatarUrl: "https://picsum.photos/id/1027/100/100", hint: "woman smiling" },
  { id: "2", name: "Alex Johnson", avatarUrl: "https://picsum.photos/id/1011/100/100", hint: "woman glasses" },
  { id: "3", name: "Bestie", avatarUrl: "https://picsum.photos/id/1012/100/100", hint: "woman friend" },
  { id: "4", name: "Dad", avatarUrl: "https://picsum.photos/id/1005/100/100", hint: "man glasses" },
];

export function KnownContactsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users />
            Known Contacts
          </div>
          <Button variant="ghost" size="sm">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add
          </Button>
        </CardTitle>
        <CardDescription>
          Your trusted circle will be alerted in an emergency. (Max 5)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockContacts.map((contact) => (
            <div key={contact.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <Image src={contact.avatarUrl} alt={contact.name} width={40} height={40} data-ai-hint={contact.hint} />
                  <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-medium">{contact.name}</span>
              </div>
              <div className="flex gap-2">
                 <Button variant="outline" size="sm">Call</Button>
                 <Button variant="outline" size="sm">Message</Button>
              </div>
            </div>
          ))}
           {mockContacts.length < 5 && (
            <div className="flex items-center gap-3 p-2 rounded-lg border-2 border-dashed">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                <PlusCircle className="h-5 w-5 text-muted-foreground" />
              </div>
              <span className="font-medium text-muted-foreground">Add new contact</span>
            </div>
           )}
        </div>
      </CardContent>
    </Card>
  );
}
