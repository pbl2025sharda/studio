"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";
import { useToast } from "@/hooks/use-toast";

type SosContextType = {
  isSosActive: boolean;
  activateSos: () => void;
  deactivateSos: () => void;
};

const SosContext = createContext<SosContextType | undefined>(undefined);

export const SosProvider = ({ children }: { children: ReactNode }) => {
  const [isSosActive, setIsSosActive] = useState(false);
  const { toast } = useToast();

  const activateSos = useCallback(() => {
    if (isSosActive) return;
    console.log("SOS Activated!");
    setIsSosActive(true);
    toast({
      title: "SOS Activated",
      description: "Emergency contacts and volunteers are being notified.",
      duration: 5000,
    });
  }, [isSosActive, toast]);

  const deactivateSos = useCallback(() => {
    if (!isSosActive) return;
    console.log("SOS Deactivated.");
    setIsSosActive(false);
    toast({
      title: "SOS Deactivated",
      description: "The emergency alert has been cancelled.",
      duration: 5000,
    });
  }, [isSosActive, toast]);

  return (
    <SosContext.Provider value={{ isSosActive, activateSos, deactivateSos }}>
      {children}
    </SosContext.Provider>
  );
};

export const useSos = () => {
  const context = useContext(SosContext);
  if (context === undefined) {
    throw new Error("useSos must be used within a SosProvider");
  }
  return context;
};
