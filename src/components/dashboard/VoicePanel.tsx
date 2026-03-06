import { useState } from "react";
import { Mic, MicOff, Hand } from "lucide-react";

const VoicePanel = () => {
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState<"en" | "ur">("en");
  const transcript = isListening ? "I want to say thank you…" : "";

  return (
    <div className="panel-card" role="region" aria-label="Voice input panel">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-foreground flex items-center gap-2">
          <Mic className="h-5 w-5 text-primary" />
          Voice Input
        </h2>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as "en" | "ur")}
          className="text-xs font-medium px-3 py-1.5 rounded-full border border-border bg-secondary text-secondary-foreground focus:ring-2 focus:ring-ring outline-none"
          aria-label="Select language"
        >
          <option value="en">English</option>
          <option value="ur">اردو (Urdu)</option>
        </select>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        {/* Mic Button */}
        <button
          onClick={() => setIsListening(!isListening)}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-ring ${
            isListening
              ? "accent-gradient glow-border status-pulse"
              : "bg-secondary hover:bg-accent"
          }`}
          aria-label={isListening ? "Stop listening" : "Start listening"}
          aria-pressed={isListening}
        >
          {isListening ? (
            <MicOff className="h-10 w-10 text-primary-foreground" />
          ) : (
            <Mic className="h-10 w-10 text-muted-foreground" />
          )}
        </button>
        <p className="text-sm text-muted-foreground">
          {isListening ? "Listening… tap to stop" : "Tap to start speaking"}
        </p>

        {/* Transcript */}
        {transcript && (
          <div className="w-full bg-secondary/50 rounded-lg p-4 border border-border/50 animate-fade-in">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Transcription</label>
            <p className="text-foreground font-medium">{transcript}</p>
          </div>
        )}

        {/* Sign Output */}
        {isListening && (
          <div className="w-full bg-accent/30 rounded-lg p-6 border border-primary/20 animate-fade-in text-center">
            <Hand className="h-12 w-12 text-primary mx-auto mb-2 animate-float" />
            <p className="text-sm font-medium text-accent-foreground">Sign: "Thank You"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoicePanel;
