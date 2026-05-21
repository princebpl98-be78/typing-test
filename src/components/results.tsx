"use client"

import { RotateCcw, Share2, Trophy } from "lucide-react"

interface ResultsProps {
  stats: {
    wpm: number;
    accuracy: number;
    correctChars: number;
    totalChars: number;
  };
  onRestart: () => void;
}

export function Results({ stats, onRestart }: ResultsProps) {
  return (
    <div className="w-full max-w-2xl mx-auto p-8 rounded-2xl bg-secondary/20 border border-border backdrop-blur-md space-y-8 animate-in fade-in zoom-in duration-300">
      <div className="flex items-center gap-3 text-primary">
        <Trophy className="w-8 h-8" />
        <h2 className="text-3xl font-bold italic uppercase tracking-wider">Test Results</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="space-y-1">
          <p className="text-muted-foreground text-sm font-medium uppercase tracking-tight">WPM</p>
          <p className="text-5xl font-black text-primary tabular-nums">{stats.wpm}</p>
        </div>
        
        <div className="space-y-1">
          <p className="text-muted-foreground text-sm font-medium uppercase tracking-tight">Accuracy</p>
          <p className="text-5xl font-black text-foreground tabular-nums">{stats.accuracy}%</p>
        </div>

        <div className="space-y-1">
          <p className="text-muted-foreground text-sm font-medium uppercase tracking-tight">Correct</p>
          <p className="text-5xl font-black text-foreground tabular-nums">{stats.correctChars}</p>
        </div>

        <div className="space-y-1">
          <p className="text-muted-foreground text-sm font-medium uppercase tracking-tight">Total</p>
          <p className="text-5xl font-black text-foreground tabular-nums">{stats.totalChars}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 pt-4">
        <button
          onClick={onRestart}
          className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/20"
        >
          <RotateCcw className="w-5 h-5" />
          Try Again
        </button>
        
        <button
          className="flex items-center justify-center gap-2 bg-secondary text-foreground px-6 py-4 rounded-xl font-bold hover:bg-secondary/80 transition-all"
          onClick={() => {
            const text = `I just got ${stats.wpm} WPM and ${stats.accuracy}% accuracy on this Typing Speed Test!`;
            navigator.clipboard.writeText(text);
            alert("Copied to clipboard!");
          }}
        >
          <Share2 className="w-5 h-5" />
          Share
        </button>
      </div>
    </div>
  )
}
