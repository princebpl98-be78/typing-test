"use client"

import React, { useEffect, useState } from "react"
import { Award, History } from "lucide-react"

export interface HighScore {
  wpm: number;
  accuracy: number;
  timeLimit: number;
  date: string;
}

interface HighScoresProps {
  currentTimeLimit: number;
  lastTestStats?: { wpm: number; accuracy: number } | null;
}

export function HighScores({ currentTimeLimit, lastTestStats }: HighScoresProps) {
  const [scores, setScores] = useState<HighScore[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("typing-scores");
    if (saved) {
      setScores(JSON.parse(saved));
    }
  }, [lastTestStats]);

  const filteredScores = scores
    .filter((s) => s.timeLimit === currentTimeLimit)
    .sort((a, b) => b.wpm - a.wpm)
    .slice(0, 5);

  if (filteredScores.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 text-muted-foreground px-1">
        <History className="w-4 h-4" />
        <h3 className="text-sm font-bold uppercase tracking-widest">Personal Bests ({currentTimeLimit}s)</h3>
      </div>
      
      <div className="bg-secondary/10 rounded-xl overflow-hidden border border-border/50">
        {filteredScores.map((score, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between p-3 border-b border-border/30 last:border-0 hover:bg-secondary/20 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-muted-foreground w-4">{index + 1}.</span>
              <div className="flex flex-col">
                <span className="text-lg font-bold tabular-nums">{score.wpm} <span className="text-[10px] font-medium text-muted-foreground italic">WPM</span></span>
                <span className="text-[10px] text-muted-foreground uppercase">{new Date(score.date).toLocaleDateString()}</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-sm font-semibold text-primary">{score.accuracy}%</span>
              <span className="text-[10px] text-muted-foreground uppercase">Accuracy</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
