"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { suggestIncidentTags } from "@/ai/flows/incident-tagging";
import { type Incident } from "@/lib/types";
import { FileWarning, List, Loader2, Sparkles } from "lucide-react";

const mockIncidents: Incident[] = [
    {
      id: "1",
      description: "Street harassment near the city park late at night.",
      location: "City Park",
      tags: ["harassment", "public disturbance"],
      timestamp: "2 days ago",
      isPublic: true,
    },
    {
      id: "2",
      description: "My bag was snatched while I was waiting for the bus.",
      location: "Main Street Bus Stop",
      tags: ["theft"],
      timestamp: "1 week ago",
      isPublic: true,
    },
];

export function IncidentReportingCard() {
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [isPublic, setIsPublic] = useState(true);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  const handleSuggestTags = async () => {
    if (!description) {
      toast({
        variant: "destructive",
        title: "Description is empty",
        description: "Please describe the incident first.",
      });
      return;
    }
    setIsSuggesting(true);
    try {
      const result = await suggestIncidentTags({ description });
      setTags(result.tags);
      toast({
        title: "Tags Suggested",
        description: "AI has suggested some tags for your report.",
      });
    } catch (error) {
      console.error("Failed to suggest tags:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not suggest tags at this moment.",
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
     toast({
        title: "Incident Reported",
        description: "Thank you for making the community safer.",
      });
      setDescription("");
      setTags([]);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <FileWarning /> Incident Reporting
        </CardTitle>
        <CardDescription>
          Log unsafe experiences to alert the community.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="report">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="report">Report an Incident</TabsTrigger>
            <TabsTrigger value="view">View Reports</TabsTrigger>
          </TabsList>
          <TabsContent value="report" className="mt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what happened..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <Label>Tags</Label>
                    <Button type="button" variant="outline" size="sm" onClick={handleSuggestTags} disabled={isSuggesting}>
                        {isSuggesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        Suggest with AI
                    </Button>
                </div>
                <div className="flex flex-wrap gap-2 rounded-md border bg-background p-2 min-h-[40px]">
                    {tags.length > 0 ? tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>) : <span className="text-sm text-muted-foreground px-2">AI-suggested tags will appear here</span>}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="public-switch">Make this report public</Label>
                <Switch id="public-switch" checked={isPublic} onCheckedChange={setIsPublic} />
              </div>
              <Button type="submit" className="w-full">Submit Report</Button>
            </form>
          </TabsContent>
          <TabsContent value="view" className="mt-4 space-y-4">
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
            {mockIncidents.map((incident) => (
                <div key={incident.id} className="rounded-lg border p-4">
                    <p className="text-sm text-muted-foreground">{incident.location} &middot; {incident.timestamp}</p>
                    <p className="mt-1 font-medium">{incident.description}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {incident.tags.map(tag => <Badge key={tag} variant="outline">{tag}</Badge>)}
                    </div>
                </div>
            ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
