import { useState, useEffect } from "react";
import { GameLayout } from "@/components/layout/GameLayout";

const COLORS = [
  { name: "ROOD", hex: "#ef4444" },
  { name: "BLAUW", hex: "#3b82f6" },
  { name: "GROEN", hex: "#10b981" },
  { name: "GEEL", hex: "#eab308" },
  { name: "PAARS", hex: "#a855f7" }
];

export function ColorMatch() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [playing, setPlaying] = useState(false);
  
  const [wordColorInfo, setWordColorInfo] = useState({ word: "", color: "" });
  
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (playing && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setPlaying(false);
    }
    return () => clearInterval(timer);
  }, [playing, timeLeft]);

  const generateNewWord = () => {
    const wordOption = COLORS[Math.floor(Math.random() * COLORS.length)];
    const colorOption = COLORS[Math.floor(Math.random() * COLORS.length)];
    setWordColorInfo({ word: wordOption.name, color: colorOption.hex });
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setPlaying(true);
    generateNewWord();
  };

  const handleChoice = (chosenHex: string) => {
    if (!playing) return;
    
    if (chosenHex === wordColorInfo.color) {
      setScore(s => s + 1);
    } else {
      setScore(s => Math.max(0, s - 1));
    }
    generateNewWord();
  };

  return (
    <GameLayout title="Kleur Matcher" description="Klik op de KLEUR van de tekst, niet op het woord zelf!">
      <div className="flex flex-col items-center w-full max-w-md">
        <div className="flex justify-between w-full mb-8 text-xl font-bold">
          <div className="bg-slate-800 px-4 py-2 rounded-xl text-indigo-400">Score: {score}</div>
          <div className={`bg-slate-800 px-4 py-2 rounded-xl ${timeLeft <= 5 ? 'text-rose-400 animate-pulse' : 'text-slate-200'}`}>Tijd: {timeLeft}s</div>
        </div>

        {!playing && timeLeft === 30 && (
          <button onClick={startGame} className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold text-xl mb-8">
            Start Spel
          </button>
        )}

        {!playing && timeLeft === 0 && (
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-emerald-400 mb-4">Tijd is op!</h2>
            <p className="text-xl text-slate-300 mb-6">Eindscore: {score}</p>
            <button onClick={startGame} className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-medium">
              Opnieuw Spelen
            </button>
          </div>
        )}

        {playing && (
          <div className="flex flex-col items-center w-full">
            <div 
              className="text-6xl sm:text-7xl font-display font-black mb-12 tracking-wider"
              style={{ color: wordColorInfo.color }}
            >
              {wordColorInfo.word}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full">
              {COLORS.map(c => (
                <button
                  key={c.name}
                  onClick={() => handleChoice(c.hex)}
                  className="py-4 rounded-2xl font-bold text-lg text-slate-900 shadow-sm border border-black/10 hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: c.hex }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </GameLayout>
  );
}
