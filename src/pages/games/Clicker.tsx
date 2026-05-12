import { useState, useEffect } from "react";
import { GameLayout } from "@/components/layout/GameLayout";
import { MousePointerClick, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Clicker() {
  const [score, setScore] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [cost, setCost] = useState(10);
  const [clicks, setClicks] = useState<{id: number, x: number, y: number}[]>([]);
  const [clickCount, setClickCount] = useState(0);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setScore(s => s + multiplier);
    
    // Add floating text
    const id = Date.now();
    setClicks(prev => [...prev, { id, x, y }]);
    setClickCount(c => c + 1);

    setTimeout(() => {
      setClicks(prev => prev.filter(c => c.id !== id));
    }, 1000);
  };

  const buyUpgrade = () => {
    if (score >= cost) {
      setScore(s => s - cost);
      setMultiplier(m => m + 1);
      setCost(c => Math.floor(c * 1.5));
    }
  };

  return (
    <GameLayout title="Klikker Heldt" description="Klik, verdien, en upgrade!">
      <div className="flex flex-col items-center w-full max-w-sm">
        <div className="text-5xl font-display font-bold text-indigo-400 mb-2">
          {score}
        </div>
        <div className="text-slate-400 mb-8 font-medium">Punten</div>

        <div className="relative mb-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleClick}
            className="w-40 h-40 bg-indigo-600 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(79,70,229,0.4)] border-4 border-indigo-400 outline-none relative overflow-hidden"
          >
            <MousePointerClick className="w-16 h-16 text-white" />
          </motion.button>

          <AnimatePresence>
            {clicks.map(click => (
              <motion.div
                key={click.id}
                initial={{ opacity: 1, y: 0, x: 0 }}
                animate={{ opacity: 0, y: -50, x: (Math.random() - 0.5) * 40 }}
                exit={{ opacity: 0 }}
                className="absolute pointer-events-none font-bold text-xl text-white drop-shadow-md z-10"
                style={{ left: click.x - 10, top: click.y - 20 }}
              >
                +{multiplier}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="w-full bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <div className="flex justify-between items-center mb-4">
            <span className="text-slate-300 font-medium flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              Muis Kracht (x{multiplier})
            </span>
            <span className="text-indigo-400 font-bold">{cost} pt</span>
          </div>
          <button
            onClick={buyUpgrade}
            disabled={score < cost}
            className={`w-full py-3 rounded-xl font-medium transition-colors ${
              score >= cost 
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white' 
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
            }`}
          >
            Koop Upgrade
          </button>
        </div>
      </div>
    </GameLayout>
  );
}
