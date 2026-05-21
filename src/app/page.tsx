"use client"

import { useState, useEffect, useCallback } from "react"
import { TypingArea } from "@/components/typing-area"
import { SettingsPanel, type TestSettings } from "@/components/settings-panel"
import { Results } from "@/components/results"
import { HighScores, type HighScore } from "@/components/high-scores"
import { ThemeToggle } from "@/components/theme-toggle"
import { generateText } from "@/lib/generate-text"
import { Keyboard } from "lucide-react"

export default function Home() {
  const [settings, setSettings] = useState<TestSettings>({
    timeLimit: 30,
    includePunctuation: false,
    includeNumbers: false,
  });

  const [testText, setTestText] = useState("");
  const [testResults, setTestResults] = useState<{
    wpm: number;
    accuracy: number;
    correctChars: number;
    totalChars: number;
  } | null>(null);
  
  const [isTestRunning, setIsTestRunning] = useState(false);

  // Initialize test text
  const startNewTest = useCallback(() => {
    // We generate enough words to last the time limit. 
    // Average person types ~40-60 wpm. Let's generate 200 words to be safe.
    const newText = generateText({
      count: 200,
      includePunctuation: settings.includePunctuation,
      includeNumbers: settings.includeNumbers,
    });
    setTestText(newText);
    setTestResults(null);
    setIsTestRunning(false);
  }, [settings]);

  useEffect(() => {
    startNewTest();
  }, [startNewTest]);

  const handleFinish = (stats: { wpm: number; accuracy: number; correctChars: number; totalChars: number }) => {
    setTestResults(stats);
    setIsTestRunning(false);

    // Save to local storage
    const newScore: HighScore = {
      wpm: stats.wpm,
      accuracy: stats.accuracy,
      timeLimit: settings.timeLimit,
      date: new Date().toISOString(),
    };

    const saved = localStorage.getItem("typing-scores");
    const scores = saved ? JSON.parse(saved) : [];
    localStorage.setItem("typing-scores", JSON.stringify([...scores, newScore]));
  };

  const handleSettingsChange = (newSettings: TestSettings) => {
    setSettings(newSettings);
    // Changing settings restarts the test
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Keyboard className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              TypeFast
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container max-w-5xl mx-auto px-4 py-12 md:py-20 flex flex-col items-center gap-12">
        {!testResults ? (
          <>
            <SettingsPanel 
              settings={settings} 
              onSettingsChange={handleSettingsChange} 
              disabled={isTestRunning}
            />
            
            <div className="w-full">
              <TypingArea 
                testText={testText}
                timeLimit={settings.timeLimit}
                onFinish={handleFinish}
                onRestart={startNewTest}
              />
            </div>
            
            {!isTestRunning && (
              <div className="mt-8 w-full">
                <HighScores currentTimeLimit={settings.timeLimit} lastTestStats={testResults} />
              </div>
            )}
          </>
        ) : (
          <div className="w-full space-y-12">
            <Results stats={testResults} onRestart={startNewTest} />
            <HighScores currentTimeLimit={settings.timeLimit} lastTestStats={testResults} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 text-center text-sm text-muted-foreground">
        <p>© 2026 TypeFast Typing Speed Test. Built with Next.js and Tailwind CSS.</p>
        <div className="mt-2 flex justify-center gap-4">
          <kbd className="px-2 py-1 rounded bg-secondary border border-border text-[10px] font-bold">TAB</kbd>
          <span>to restart test</span>
        </div>
      </footer>
    </div>
  )
}
