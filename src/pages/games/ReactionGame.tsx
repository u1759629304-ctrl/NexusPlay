import { useState, useEffect, useRef } from "react";
import { GameLayout } from "@/components/layout/GameLayout";

export function ReactionGame() {
  const [state, setState] = useState<'waiting' | 'ready' | 'clicked' | 'too_early'>('waiting');
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const startGame = () => {
    setState('waiting');
    setReactionTime(null);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    // Random interval between 2 and 5 seconds
    const delay = Math.random() * 3000 + 2000;
    
    timeoutRef.current = setTimeout(() => {
      setState('ready');
      startTimeRef.current = performance.now();
    }, delay);
  };

  const handleClick = () => {
    if (state === 'waiting') {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setState('too_early');
    } else if (state === 'ready') {
      const endTime = performance.now();
      setReactionTime(endTime - startTimeRef.current);
      setState('clicked');
    } else {
      startGame();
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  let bgColor = "bg-slate-800";
  let message = "Klik om te starten";
  let textColor = "text-slate-200";

  switch (state) {
    case 'waiting':
      bgColor = "bg-rose-600";
      message = "Wacht op rood...";
      break;
    case 'ready':
      bgColor = "bg-emerald-500";
      message = "KLIK NU!";
      textColor = "text-emerald-950";
      break;
    case 'clicked':
      bgColor = "bg-indigo-600";
      message = `${Math.round(reactionTime!)} ms\nKlik om opnieuw te spelen`;
      break;
    case 'too_early':
      bgColor = "bg-slate-800";
      message = "Te vroeg! Klik om opnieuw te proberen";
      textColor = "text-rose-400";
      break;
  }

  return (
    <GameLayout title="Reactie Tester" description="Klik zodra het scherm groen wordt.">
      <button 
        className={`w-full max-w-2xl h-[400px] rounded-3xl transition-colors duration-200 flex items-center justify-center font-display font-bold text-3xl md:text-5xl whitespace-pre-wrap text-center ${bgColor} ${textColor}`}
        onClick={handleClick}
        onMouseDown={(e) => { e.preventDefault(); }} // prevent text selection
      >
        {message}
      </button>
    </GameLayout>
  );
}
