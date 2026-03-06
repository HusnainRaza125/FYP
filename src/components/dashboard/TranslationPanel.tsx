import { useState } from "react";
import { Languages, Volume2, Smile, Meh, Frown } from "lucide-react";

type Sentiment = "positive" | "neutral" | "negative";

const sentimentConfig: Record<Sentiment, { icon: React.ElementType; label: string; className: string }> = {
  positive: { icon: Smile, label: "Positive", className: "sentiment-positive" },
  neutral: { icon: Meh, label: "Neutral", className: "sentiment-neutral" },
  negative: { icon: Frown, label: "Negative", className: "sentiment-negative" },
};

const TranslationPanel = () => {
  const [showUrdu, setShowUrdu] = useState(false);
  const [sentiment, setSentiment] = useState<Sentiment>("positive");

  const detectedText = "Hello, how are you today?";
  const urduText = "ہیلو، آپ آج کیسے ہیں؟";

  const { icon: SentimentIcon, label, className } = sentimentConfig[sentiment];

  const cycleSentiment = () => {
    const order: Sentiment[] = ["positive", "neutral", "negative"];
    setSentiment((prev) => order[(order.indexOf(prev) + 1) % order.length]);
  };

  return (
    <div className="panel-card" role="region" aria-label="Translation output panel">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-foreground flex items-center gap-2">
          <Languages className="h-5 w-5 text-primary" />
          Translation Output
        </h2>
      </div>

      {/* Detected text */}
      <div className="flex-1 space-y-4">
        <div>
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Detected Gesture</label>
          <div className="bg-secondary/50 rounded-lg p-4 border border-border/50">
            <p className="text-xl font-display font-semibold text-foreground">{detectedText}</p>
          </div>
        </div>

        {/* Urdu toggle */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Translation</label>
            <button
              onClick={() => setShowUrdu(!showUrdu)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                showUrdu
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary text-secondary-foreground border-border hover:border-primary/50"
              }`}
              aria-pressed={showUrdu}
            >
              {showUrdu ? "اردو Active" : "Show اردو"}
            </button>
          </div>
          {showUrdu && (
            <div className="bg-secondary/50 rounded-lg p-4 border border-border/50 animate-fade-in">
              <p className="text-xl font-semibold text-foreground text-right" dir="rtl">{urduText}</p>
            </div>
          )}
        </div>

        {/* Sentiment */}
        <div>
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Sentiment</label>
          <button
            onClick={cycleSentiment}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${className}`}
            aria-label={`Sentiment: ${label}. Click to cycle.`}
          >
            <SentimentIcon className="h-4 w-4" />
            {label}
          </button>
        </div>

        {/* TTS */}
        <button
          className="w-full mt-auto flex items-center justify-center gap-2 accent-gradient text-primary-foreground rounded-lg py-3 font-medium transition-all hover:opacity-90"
          aria-label="Play text to speech"
        >
          <Volume2 className="h-5 w-5" />
          Play Text-to-Speech
        </button>
      </div>
    </div>
  );
};

export default TranslationPanel;
