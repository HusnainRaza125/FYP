import { Settings, X, Sliders, Globe, Palette, Hand } from "lucide-react";

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
}

const SettingsPanel = ({ open, onClose }: SettingsPanelProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm" onClick={onClose}>
      <div
        className="glass-card w-full max-w-md mx-4 p-6 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Settings"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            Settings
          </h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors" aria-label="Close settings">
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Sensitivity */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
              <Sliders className="h-4 w-4 text-primary" />
              Gesture Sensitivity
            </label>
            <input
              type="range"
              min="1"
              max="10"
              defaultValue="7"
              className="w-full accent-primary h-2 bg-secondary rounded-full appearance-none cursor-pointer"
              aria-label="Gesture sensitivity"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>

          {/* Language */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
              <Globe className="h-4 w-4 text-primary" />
              Language Preference
            </label>
            <select className="w-full px-4 py-2.5 rounded-lg border border-border bg-secondary text-secondary-foreground focus:ring-2 focus:ring-ring outline-none">
              <option>English</option>
              <option>اردو (Urdu)</option>
              <option>Both</option>
            </select>
          </div>

          {/* Theme */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
              <Palette className="h-4 w-4 text-primary" />
              Appearance
            </label>
            <div className="flex gap-2">
              {["Light", "Dark", "System"].map((theme) => (
                <button
                  key={theme}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    theme === "Light"
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-secondary text-secondary-foreground border-border hover:border-primary/50"
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>

          {/* Custom gesture */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
              <Hand className="h-4 w-4 text-primary" />
              Custom Gesture Training
            </label>
            <button className="w-full py-2.5 rounded-lg border-2 border-dashed border-border text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors">
              + Add New Custom Gesture
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
