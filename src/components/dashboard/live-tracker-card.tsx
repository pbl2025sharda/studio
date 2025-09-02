"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, ShieldCheck, User, Siren } from "lucide-react";
import { useSos } from "@/contexts/sos-context";

export function LiveTrackerCard() {
  const { isSosActive } = useSos();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin />
          Live Location Tracker
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
          <Image
            src="https://picsum.photos/seed/map/1200/675"
            alt="Map placeholder"
            fill
            className="object-cover"
            data-ai-hint="world map"
          />
          <div className="absolute inset-0 bg-black/20"></div>

          {isSosActive && (
            <>
              {/* User Location */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <MapPin className="h-10 w-10 text-accent animate-pulse" fill="currentColor" />
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-background px-2 py-1 text-xs font-bold">
                    You
                  </span>
                </div>
              </div>
              {/* Volunteer 1 */}
              <div className="absolute left-[35%] top-[40%]">
                <div className="relative">
                  <User className="h-8 w-8 text-green-400" />
                   <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-background px-2 py-1 text-xs">
                    200m away
                  </span>
                </div>
              </div>
               {/* Volunteer 2 */}
              <div className="absolute right-[30%] top-[60%]">
                <div className="relative">
                  <User className="h-8 w-8 text-green-400" />
                   <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-background px-2 py-1 text-xs">
                    450m away
                  </span>
                </div>
              </div>
              {/* Police */}
              <div className="absolute left-[25%] bottom-[20%]">
                <div className="relative">
                  <Siren className="h-8 w-8 text-blue-400" />
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-background px-2 py-1 text-xs">
                    ETA: 3 min
                  </span>
                </div>
              </div>
            </>
          )}

          {/* Safe Zone */}
          <div className="absolute right-[15%] top-[25%]">
            <div className="relative">
              <ShieldCheck className="h-8 w-8 text-white" />
              <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-background px-2 py-1 text-xs">
                Safe Zone
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
