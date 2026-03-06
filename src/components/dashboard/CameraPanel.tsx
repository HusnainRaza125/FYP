import { useState } from "react";
import { Camera, AlertTriangle, CheckCircle, Loader2 } from "lucide-react";

type Status = "idle" | "detecting" | "recognized" | "warning";

const statusConfig: Record<Status, { label: string; icon: React.ElementType; className: string }> = {
  idle: { label: "Camera Ready", icon: Camera, className: "text-muted-foreground bg-muted" },
  detecting: { label: "Detecting…", icon: Loader2, className: "text-info bg-info/10 border-info/20" },
  recognized: { label: "Gesture Recognized", icon: CheckCircle, className: "text-success bg-success/10 border-success/20" },
  warning: { label: "Low Light Warning", icon: AlertTriangle, className: "text-warning bg-warning/10 border-warning/20" },
};

const CameraPanel = () => {
  const [status, setStatus] = useState<Status>("idle");

  const cycleStatus = () => {
    const order: Status[] = ["idle", "detecting", "recognized", "warning"];
    setStatus((prev) => order[(order.indexOf(prev) + 1) % order.length]);
  };

  const { label, icon: StatusIcon, className } = statusConfig[status];

  return (
    <div className="panel-card" role="region" aria-label="Camera feed panel">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-foreground flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          Live Camera Feed
        </h2>
        <button
          onClick={cycleStatus}
          className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${className}`}
          aria-live="polite"
        >
          <StatusIcon className={`h-3.5 w-3.5 ${status === "detecting" ? "animate-spin" : ""}`} />
          {label}
        </button>
      </div>

      {/* Simulated camera viewport */}
      <div className="flex-1 bg-foreground/5 rounded-lg overflow-hidden relative min-h-[280px] flex items-center justify-center border border-border/50">
        <div className="absolute inset-4 border-2 border-dashed border-primary/30 rounded-lg" />
        {status === "recognized" && (
          <div className="absolute top-6 left-6 right-6 border-2 border-success rounded-lg h-32 flex items-center justify-center">
            <span className="text-success font-display font-bold text-lg">✋ Open Hand Detected</span>
          </div>
        )}
        {status === "idle" && (
          <div className="text-center text-muted-foreground">
            <Camera className="h-12 w-12 mx-auto mb-3 opacity-40" />
            <p className="text-sm">Camera feed will appear here</p>
            <p className="text-xs mt-1">Click status badge to simulate states</p>
          </div>
        )}
        {status === "detecting" && (
          <div className="text-center text-info">
            <Loader2 className="h-10 w-10 mx-auto mb-3 animate-spin" />
            <p className="text-sm font-medium">Scanning for gestures…</p>
          </div>
        )}
        {status === "warning" && (
          <div className="text-center text-warning">
            <AlertTriangle className="h-10 w-10 mx-auto mb-3" />
            <p className="text-sm font-medium">Low light detected</p>
            <p className="text-xs mt-1">Improve lighting for better accuracy</p>
          </div>
        )}
        {/* Corner markers */}
        <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-primary/50 rounded-tl" />
        <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-primary/50 rounded-tr" />
        <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-primary/50 rounded-bl" />
        <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-primary/50 rounded-br" />
      </div>
    </div>
  );
};

export default CameraPanel;
