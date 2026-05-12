import { useState } from "react";
import { GameLayout } from "@/components/layout/GameLayout";

export function NumberGuess() {
  const [target, setTarget] = useState(Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Raad een getal tussen 1 en 100");
  const [attempts, setAttempts] = useState(0);
  const [won, setWon] = useState(false);

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (won) return;
    
    const num = parseInt(guess);
    if (isNaN(num)) return;

    setAttempts(a => a + 1);

    if (num === target) {
      setMessage(`Goedzo! Gevonden in ${attempts + 1} beurten.`);
      setWon(true);
    } else if (num < target) {
      setMessage("Hoger!");
      setGuess("");
    } else {
      setMessage("Lager!");
      setGuess("");
    }
  };

  const resetGame = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setMessage("Raad een getal tussen 1 en 100");
    setAttempts(0);
    setWon(false);
  };

  return (
    <GameLayout title="Raad Het Getal" description="Is het hoger of lager?">
      <div className="flex flex-col items-center max-w-sm w-full">
        <div className={`text-2xl font-bold mb-8 text-center ${won ? 'text-emerald-400' : 'text-slate-200'}`}>
          {message}
        </div>

        <form onSubmit={handleGuess} className="w-full flex gap-2 mb-8">
          <input 
            type="number" 
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            disabled={won}
            min="1"
            max="100"
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 font-display text-2xl text-center"
            placeholder="1-100"
            autoFocus
          />
          <button 
            type="submit"
            disabled={won || !guess}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-bold transition-colors"
          >
            Raad
          </button>
        </form>

        <div className="text-slate-400 mb-8 border border-slate-800 px-4 py-2 rounded-lg">
          Beurten: <span className="font-bold text-white">{attempts}</span>
        </div>

        {won && (
          <button 
            onClick={resetGame}
            className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-medium transition-colors"
          >
            Opnieuw Spelen
          </button>
        )}
      </div>
    </GameLayout>
  );
}
