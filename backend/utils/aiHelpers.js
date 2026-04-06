// utils/aiHelpers.js

export const STOPWORDS = new Set([
  "the","and","for","with","that","this","a","an","to","of","in","on","at",
  "is","are","it","as","by","from","your","you"
]);

export function simpleClean(text) {
  if (!text) return "";
  let s = text.replace(/\s+/g, " ").trim();
  s = s.replace(/[-_]{2,}/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function heuristicHashtags(text, count = 4) {
  if (!text) return [];
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOPWORDS.has(w));

  const freq = {};
  for (const w of words) freq[w] = (freq[w] || 0) + 1;

  const sorted = Object.keys(freq).sort((a,b) => freq[b]-freq[a]);
  const picks = sorted.slice(0,count);
  return picks.map(w => `#${w}`);
}

export function heuristicDescription(text, maxWords = 25) {
  if (!text) return "";
  const words = text.split(/\s+/).slice(0, maxWords).join(" ");
  return `${words.charAt(0).toUpperCase() + words.slice(1)}.`;
}
