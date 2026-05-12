import { useState, useEffect, useRef } from "react";
import { GameLayout } from "@/components/layout/GameLayout";

const COLORS = [
  { id: 0, bg: "bg-rose-500", active: "bg-rose-300" },
  { id: 1, bg: "bg-emerald-500", active: "bg-emerald-300" },
  { id: 2, bg: "bg-amber-500", active: "bg-amber-100" },
  { id: 3, bg: "bg-indigo-500", active: "bg-indigo-200" }
];

export function SimonSays() {
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerInput, setPlayerInput] = useState<number[]>([]);
  const [playing, setPlaying] = useState(false);
  const [showingSequence, setShowingSequence] = useState(false);
  const [activeSquare, setActiveSquare] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const startNextRound = (currentSequence: number[]) => {
    const nextItem = Math.floor(Math.random() * 4);
    const newSeq = [...currentSequence, nextItem];
    setSequence(newSeq);
    setPlayerInput([]);
    setShowingSequence(true);
    playSequence(newSeq);
  };

  const playSequence = async (seq: number[]) => {
    await new Promise(r => setTimeout(r, 800)); // wait before starting sequence
    for (let i = 0; i < seq.length; i++) {
      setActiveSquare(seq[i]);
      await new Promise(r => setTimeout(r, 600));
      setActiveSquare(null);
      await new Promise(r => setTimeout(r, 200));
    }
    setShowingSequence(false);
  };

  const handleSquareClick = (id: number) => {
    if (!playing || showingSequence) return;
    
    // flash the square briefly
    setActiveSquare(id);
    setTimeout(() => setActiveSquare(null), 200);

    const newInput = [...playerInput, id];
    setPlayerInput(newInput);

    // Check if correct
    const isCorrect = newInput[newInput.length - 1] === sequence[newInput.length - 1];

    if (!isCorrect) {
      // Game Over
      setPlaying(false);
      return;
    }

    if (newInput.length === sequence.length) {
      setScore(s => s + 1);
      setTimeout(() => startNextRound(sequence), 500);
    }
  };

  const startGame = () => {
    setScore(0);
    setPlaying(true);
    startNextRound([]);
  };

  return (
    <GameLayout title="Simon Zegt" description="Onthoud het patroon en klik het na.">
      <div className="flex flex-col items-center">
        <div className="mb-8 font-display text-2xl">
          {playing ? (
            showingSequence ? <span className="text-indigo-400">Simon zegt...</span> : <span className="text-emerald-400">Jouw beurt!</span>
          ) : (
            score > 0 ? <span className="text-rose-400">Spel Vóórbij! Score: {score}</span> : <span className="text-slate-400">Klaar?</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 w-64 h-64 mb-10">
          {COLORS.map(c => (
            <button
              key={c.id}
              disabled={!playing || showingSequence}
              onClick={() => handleSquareClick(c.id)}
              className={`rounded-2xl transition-all duration-200 ${activeSquare === c.id ? c.active + ' scale-95 shadow-[0_0_30px_rgba(255,255,255,0.4)]' : c.bg + ' hover:opacity-80'}`}
            />
          ))}
        </div>

        {!playing && (
          <button onClick={startGame} className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl font-medium">
            {score > 0 ? "Opnieuw" : "Start"} Spel
          </button>
        )}
      </div>
    </GameLayout>
  );
}
