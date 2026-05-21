"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"
import { RotateCcw } from "lucide-react"

interface TypingAreaProps {
  testText: string;
  timeLimit: number;
  onFinish: (stats: { wpm: number; accuracy: number; correctChars: number; totalChars: number }) => void;
  onRestart: () => void;
}

export function TypingArea({ testText, timeLimit, onFinish, onRestart }: TypingAreaProps) {
  const [userInput, setUserInput] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [isFinished, setIsFinished] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const userInputRef = useRef("");
  const statsRef = useRef({ correctChars: 0, wpm: 0, accuracy: 0 });

  // Initialize/Reset
  useEffect(() => {
    setTimeLeft(timeLimit);
    setUserInput("");
    userInputRef.current = "";
    setIsActive(false);
    setIsFinished(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [testText, timeLimit]);

  // When timeLeft reaches 0, mark as finished
  useEffect(() => {
    if (timeLeft === 0 && isActive && !isFinished) {
      setIsActive(false);
      setIsFinished(true);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  }, [timeLeft, isActive, isFinished]);

  // Separate effect to trigger onFinish after state updates are committed
  useEffect(() => {
    if (isFinished) {
      const input = userInputRef.current;
      const correctChars = calculateCorrectChars(input, testText);
      const accuracy = input.length > 0 ? (correctChars / input.length) * 100 : 0;
      const timeUsedMinutes = timeLimit / 60;
      const wpm = Math.round((correctChars / 5) / timeUsedMinutes);

      onFinish({
        wpm,
        accuracy: Math.round(accuracy),
        correctChars,
        totalChars: input.length
      });
    }
  }, [isFinished, testText, timeLimit, onFinish]);

  const startTimer = useCallback(() => {
    if (timerRef.current) return;
    
    setIsActive(true);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
  }, []);

  const calculateCorrectChars = (input: string, target: string) => {
    let correct = 0;
    for (let i = 0; i < input.length; i++) {
      if (input[i] === target[i]) correct++;
    }
    return correct;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isFinished) return;
    
    const value = e.target.value;
    if (!isActive && value.length > 0) {
      startTimer();
    }
    
    if (value.length <= testText.length) {
      setUserInput(value);
      userInputRef.current = value;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      e.preventDefault();
      onRestart();
    }
  };

  // Re-focus input on container click
  const handleContainerClick = () => {
    inputRef.current?.focus();
  };

  // UI rendering of characters
  const renderCharacters = () => {
    const chars = testText.split("");
    
    return chars.map((char, index) => {
      let colorClass = "text-muted-foreground/40"; // default
      let isCurrent = index === userInput.length;
      
      if (index < userInput.length) {
        colorClass = userInput[index] === char 
          ? "text-foreground font-medium" 
          : "text-destructive border-b border-destructive";
      }

      return (
        <span 
          key={index} 
          className={`relative transition-colors duration-100 ${colorClass} ${isCurrent ? "after:content-[''] after:absolute after:-left-[1px] after:bottom-0 after:top-0 after:w-[2px] after:bg-primary after:animate-pulse" : ""}`}
        >
          {char}
        </span>
      );
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center px-2">
        <div className="text-4xl font-mono font-bold text-primary tabular-nums">
          {timeLeft}s
        </div>
        <button 
          onClick={onRestart}
          className="p-2 rounded-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          title="Restart (Tab)"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
      </div>

      <div 
        onClick={handleContainerClick}
        className="relative min-h-[140px] text-2xl font-mono leading-relaxed cursor-text select-none outline-none"
      >
        <input
          ref={inputRef}
          type="text"
          className="absolute opacity-0 pointer-events-none"
          value={userInput}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        
        <div className="flex flex-wrap gap-x-[0.25em]">
          {renderCharacters()}
        </div>
      </div>
      
      {!isActive && !isFinished && userInput.length === 0 && (
        <div className="text-center text-muted-foreground animate-pulse">
          Start typing to begin...
        </div>
      )}
    </div>
  )
}
