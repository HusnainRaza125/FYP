import { X, BarChart3, Zap, Sun } from "lucide-react";

interface ModelInfoModalProps {
  open: boolean;
  onClose: () => void;
}

const ModelInfoModal = ({ open, onClose }: ModelInfoModalProps) => {
  if (!open) return null;

  const metrics = [
    { icon: BarChart3, label: "Model Accuracy", value: "94.7%", color: "text-success" },
    { icon: Zap, label: "Avg Latency", value: "~45ms", color: "text-info" },
    { icon: Sun, label: "Lighting", value: "Good", color: "text-warning" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm" onClick={onClose}>
      <div
        className="glass-card w-full max-w-sm mx-4 p-6 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Model information"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-bold text-foreground">Model Info</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors" aria-label="Close">
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-4">
          {metrics.map((m) => (
            <div key={m.label} className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg border border-border/50">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <m.icon className={`h-5 w-5 ${m.color}`} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{m.label}</p>
                <p className="font-display font-bold text-foreground text-lg">{m.value}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground mt-4 text-center">
          TensorFlow/Keras CNN • Trained on 10k+ samples
        </p>
      </div>
    </div>
  );
};

export default ModelInfoModal;
