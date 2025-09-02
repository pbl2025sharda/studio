import { Header } from "@/components/header";
import { SosControl } from "@/components/dashboard/sos-control";
import { KnownContactsCard } from "@/components/dashboard/known-contacts-card";
import { IncidentReportingCard } from "@/components/dashboard/incident-reporting-card";
import { SupportServicesCard } from "@/components/dashboard/support-services-card";
import { LiveTrackerCard } from "@/components/dashboard/live-tracker-card";
import { AuthorityPanelCard } from "@/components/dashboard/authority-panel-card";
import { VoiceSosWidget } from "@/components/voice-sos-widget";
import { ProfileCard } from "@/components/dashboard/profile-card";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <SosControl />
            <LiveTrackerCard />
            <AuthorityPanelCard />
          </div>
          <div className="flex flex-col gap-8">
            <ProfileCard />
            <KnownContactsCard />
            <IncidentReportingCard />
            <SupportServicesCard />
          </div>
        </div>
      </main>
      <VoiceSosWidget />
    </div>
  );
}
