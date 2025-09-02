"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type SupportService } from "@/lib/types";
import {
  HeartHandshake,
  MessageCircle,
  Phone,
  LifeBuoy,
} from "lucide-react";

const services: SupportService[] = [
  {
    id: "1",
    name: "NGOs & Helplines",
    description: "Connect with local support organizations.",
    icon: HeartHandshake,
  },
  {
    id: "2",
    name: "Therapists & Counselors",
    description: "Speak with a professional for mental health support.",
    icon: LifeBuoy,
  },
  {
    id: "3",
    name: "Anonymous Chat",
    description: "Talk to someone without revealing your identity.",
    icon: MessageCircle,
  },
  {
    id: "4",
    name: "Country-Specific Helplines",
    description: "Access a database of helplines for over 20 countries.",
    icon: Phone,
  },
];

export function SupportServicesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <HeartHandshake /> Support Services
        </CardTitle>
        <CardDescription>
          You are not alone. Help is available.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <div className="flex items-center gap-3">
                <service.icon className="h-8 w-8 text-primary" />
                <div>
                  <h4 className="font-semibold">{service.name}</h4>
                  <p className="text-xs text-muted-foreground">{service.description}</p>
                </div>
              </div>
              <Button variant="secondary" size="sm">Connect</Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
