"use client"

import { Clock, Hash, Type } from "lucide-react"

export interface TestSettings {
  timeLimit: number;
  includePunctuation: boolean;
  includeNumbers: boolean;
}

interface SettingsPanelProps {
  settings: TestSettings;
  onSettingsChange: (settings: TestSettings) => void;
  disabled?: boolean;
}

export function SettingsPanel({ settings, onSettingsChange, disabled }: SettingsPanelProps) {
  const timeOptions = [15, 30, 60, 120];

  return (
    <div className={`flex flex-wrap items-center gap-6 p-4 rounded-xl bg-secondary/30 backdrop-blur-sm transition-opacity ${disabled ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
      {/* Time Selection */}
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-muted-foreground" />
        <div className="flex bg-background/50 rounded-lg p-1">
          {timeOptions.map((time) => (
            <button
              key={time}
              onClick={() => onSettingsChange({ ...settings, timeLimit: time })}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                settings.timeLimit === time
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "hover:bg-accent text-muted-foreground"
              }`}
            >
              {time}s
            </button>
          ))}
        </div>
      </div>

      <div className="h-6 w-px bg-border hidden sm:block" />

      {/* Toggles */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => onSettingsChange({ ...settings, includePunctuation: !settings.includePunctuation })}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
            settings.includePunctuation
              ? "bg-primary/10 text-primary border border-primary/20"
              : "text-muted-foreground border border-transparent hover:bg-accent"
          }`}
        >
          <Type className="w-4 h-4" />
          Punctuation
        </button>

        <button
          onClick={() => onSettingsChange({ ...settings, includeNumbers: !settings.includeNumbers })}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
            settings.includeNumbers
              ? "bg-primary/10 text-primary border border-primary/20"
              : "text-muted-foreground border border-transparent hover:bg-accent"
          }`}
        >
          <Hash className="w-4 h-4" />
          Numbers
        </button>
      </div>
    </div>
  )
}
