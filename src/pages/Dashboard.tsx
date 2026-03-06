import { useState } from "react";
import { Link } from "react-router-dom";
import { Hand, Settings, BarChart3, ArrowLeft } from "lucide-react";
import CameraPanel from "@/components/dashboard/CameraPanel";
import TranslationPanel from "@/components/dashboard/TranslationPanel";
import VoicePanel from "@/components/dashboard/VoicePanel";
import SettingsPanel from "@/components/dashboard/SettingsPanel";
import ModelInfoModal from "@/components/dashboard/ModelInfoModal";

const Dashboard = () => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [modelInfoOpen, setModelInfoOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <header className="glass-card border-b border-border/50 sticky top-0 z-40">
        <div className="flex items-center justify-between h-14 px-4 max-w-[1600px] mx-auto">
          <div className="flex items-center gap-3">
            <Link to="/" className="p-2 rounded-lg hover:bg-secondary transition-colors" aria-label="Back to home">
              <ArrowLeft className="h-5 w-5 text-muted-foreground" />
            </Link>
            <div className="flex items-center gap-2">
              <Hand className="h-5 w-5 text-primary" />
              <span className="font-display font-bold text-foreground">Dashboard</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setModelInfoOpen(true)}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Model info"
            >
              <BarChart3 className="h-5 w-5 text-muted-foreground" />
            </button>
            <button
              onClick={() => setSettingsOpen(true)}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Settings"
            >
              <Settings className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </header>

      {/* 3-Panel Layout */}
      <main className="flex-1 p-4 max-w-[1600px] mx-auto w-full">
        <div className="grid lg:grid-cols-3 gap-4 h-full min-h-[calc(100vh-72px)]">
          <CameraPanel />
          <TranslationPanel />
          <VoicePanel />
        </div>
      </main>

      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <ModelInfoModal open={modelInfoOpen} onClose={() => setModelInfoOpen(false)} />
    </div>
  );
};

export default Dashboard;
