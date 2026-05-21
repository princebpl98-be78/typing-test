import { commonWords } from "./words";

export function generateText(options: {
  count: number;
  includePunctuation: boolean;
  includeNumbers: boolean;
}): string {
  const { count, includePunctuation, includeNumbers } = options;
  let words: string[] = [];

  for (let i = 0; i < count; i++) {
    let word = commonWords[Math.floor(Math.random() * commonWords.length)];

    // Occasionally add numbers if enabled
    if (includeNumbers && Math.random() < 0.15) {
      word = Math.floor(Math.random() * 1000).toString();
    }

    words.push(word);
  }

  if (includePunctuation) {
    words = words.map((word, index) => {
      const rand = Math.random();
      
      // Capitalize first word or after a "period"
      if (index === 0 || (index > 0 && [".", "!", "?"].some(p => words[index-1].endsWith(p)))) {
        word = word.charAt(0).toUpperCase() + word.slice(1);
      }

      // Add punctuation at the end of words
      if (rand < 0.1) return word + ".";
      if (rand < 0.15) return word + ",";
      if (rand < 0.17) return word + "?";
      if (rand < 0.18) return word + "!";
      if (rand < 0.19) return word + ";";
      if (rand < 0.2) return word + ":";
      
      return word;
    });

    // Ensure last word ends with a period if punctuation is on
    const lastIdx = words.length - 1;
    if (!/[.!?]$/.test(words[lastIdx])) {
      words[lastIdx] = words[lastIdx] + ".";
    }
  }

  return words.join(" ");
}
