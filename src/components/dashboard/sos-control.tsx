"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSos } from "@/contexts/sos-context";
import { cn } from "@/lib/utils";
import { ShieldAlert, PhoneOff } from "lucide-react";

const COUNTDOWN_SECONDS = 10;

export function SosControl() {
  const { isSosActive, activateSos, deactivateSos } = useSos();
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSosActive) {
      setCountdown(COUNTDOWN_SECONDS);
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isSosActive]);

  return (
    <Card className="overflow-hidden">
      <CardContent className="flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-card">
        {!isSosActive ? (
          <>
            <p className="mb-4 text-lg font-medium text-muted-foreground">
              Feeling unsafe? Tap the button for immediate assistance.
            </p>
            <button
              onClick={activateSos}
              className={cn(
                "relative flex h-48 w-48 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform duration-200 ease-in-out hover:scale-105 active:scale-95",
                "md:h-64 md:w-64"
              )}
              aria-label="Activate SOS"
            >
              <span className="absolute animate-ping-slow h-full w-full rounded-full bg-accent opacity-75"></span>
              <div className="z-10 flex flex-col items-center">
                <ShieldAlert className="h-16 w-16 md:h-24 md:w-24" />
                <span className="mt-2 text-2xl font-bold uppercase tracking-wider md:text-3xl">
                  SOS
                </span>
              </div>
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-6">
            <h2 className="text-2xl font-bold text-primary animate-pulse">
              SOS ACTIVATED
            </h2>
            <p className="text-muted-foreground">
              Help is on the way. Your location has been shared with your trusted
              contacts and nearby volunteers.
            </p>
            <div className="relative h-48 w-48">
              <svg className="h-full w-full" viewBox="0 0 100 100">
                <circle
                  className="stroke-current text-muted"
                  strokeWidth="7"
                  cx="50"
                  cy="50"
                  r="45"
                  fill="transparent"
                ></circle>
                <circle
                  className="stroke-current text-primary transition-all duration-1000 ease-linear"
                  strokeWidth="7"
                  strokeDasharray={2 * Math.PI * 45}
                  strokeDashoffset={2 * Math.PI * 45 * (1 - countdown / COUNTDOWN_SECONDS)}
                  strokeLinecap="round"
                  cx="50"
                  cy="50"
                  r="45"
                  fill="transparent"
                  transform="rotate(-90 50 50)"
                ></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-5xl font-bold text-primary">
                  {countdown > 0 ? countdown : "GO!"}
                </div>
                {countdown > 0 && <span className="text-sm text-muted-foreground">Alerting in...</span>}
                {countdown === 0 && <span className="text-sm text-green-500 font-bold">Alert Sent!</span>}
              </div>
            </div>
             <p className="text-sm text-muted-foreground">Estimated arrival: 5 minutes</p>
            <Button
              onClick={deactivateSos}
              size="lg"
              variant="destructive"
            >
              <PhoneOff className="mr-2 h-5 w-5" />
              Cancel SOS
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
