"use client";

import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Mic, Loader2, Bot } from "lucide-react";
import { useSos } from "@/contexts/sos-context";
import { useToast } from "@/hooks/use-toast";
import { voiceActivatedSos } from "@/ai/flows/voice-activated-sos";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function VoiceSosWidget() {
  const { activateSos, isSosActive } = useSos();
  const { toast } = useToast();
  const [isListening, setIsListening] = useState(false);
  const [activationPhrase, setActivationPhrase] = useState("Help Me");
  const [spokenPhrase, setSpokenPhrase] = useState("");

  const handleVoiceCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isListening || !spokenPhrase) return;

    setIsListening(true);
    toast({
      title: "Processing Command...",
      description: `Checking if "${spokenPhrase}" is the activation phrase.`,
    });

    try {
      const result = await voiceActivatedSos({
        voiceCommand: spokenPhrase,
        activationPhrase,
      });

      if (result.sosTriggered) {
        activateSos();
        toast({
          title: "Voice SOS Activated!",
          description: "Help is on the way.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Activation Failed",
          description: "The spoken phrase did not match your activation phrase.",
        });
      }
    } catch (error) {
      console.error("Voice SOS error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not process voice command.",
      });
    } finally {
      setIsListening(false);
      setSpokenPhrase("");
    }
  };

  if (isSosActive) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            size="icon"
            className="h-16 w-16 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
          >
            <Mic className="h-8 w-8" />
            <span className="sr-only">Voice Activated SOS</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 mr-4">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="font-medium leading-none flex items-center gap-2">
                <Bot /> Voice Activated SOS
              </h4>
              <p className="text-sm text-muted-foreground">
                Trigger an SOS with a spoken phrase.
              </p>
            </div>
            <div className="grid gap-2">
              <div className="space-y-1">
                <Label htmlFor="activation-phrase">Activation Phrase</Label>
                <Input
                  id="activation-phrase"
                  value={activationPhrase}
                  onChange={(e) => setActivationPhrase(e.target.value)}
                />
              </div>
              <form onSubmit={handleVoiceCommand}>
                <Label htmlFor="spoken-phrase">Simulate Spoken Phrase</Label>
                <div className="flex gap-2">
                  <Input
                    id="spoken-phrase"
                    placeholder='Say "Help Me"'
                    value={spokenPhrase}
                    onChange={(e) => setSpokenPhrase(e.target.value)}
                    disabled={isListening}
                  />
                  <Button type="submit" disabled={isListening || !spokenPhrase}>
                    {isListening ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Send"
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
