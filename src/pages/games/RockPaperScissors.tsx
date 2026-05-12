import { useState } from "react";
import { GameLayout } from "@/components/layout/GameLayout";
import { Hand, Circle, Square } from "lucide-react"; // Wait, lucide doesn't have rock/paper/scissors hand specifically, lets just use generic icons. Rock = Circle, Paper = Square, Scissors = Scissors. Wait, there is a Scissors!
import { Scissors } from "lucide-react";
import { motion } from "motion/react";

const CHOICES = [
  { id: "rock", name: "Steen", icon: Circle },
  { id: "paper", name: "Papier", icon: Square },
  { id: "scissors", name: "Schaar", icon: Scissors }
];

export function RockPaperScissors() {
  const [playerChoice, setPlayerChoice] = useState<string | null>(null);
  const [computerChoice, setComputerChoice] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [score, setScore] = useState({ won: 0, lost: 0, draw: 0 });

  const playGame = (choiceId: string) => {
    const compOptions = ["rock", "paper", "scissors"];
    const compChoice = compOptions[Math.floor(Math.random() * compOptions.length)];
    
    setPlayerChoice(choiceId);
    setComputerChoice(compChoice);

    if (choiceId === compChoice) {
      setResult("Gelijkspel!");
      setScore(s => ({ ...s, draw: s.draw + 1 }));
    } else if (
      (choiceId === "rock" && compChoice === "scissors") ||
      (choiceId === "paper" && compChoice === "rock") ||
      (choiceId === "scissors" && compChoice === "paper")
    ) {
      setResult("Jij Wint!");
      setScore(s => ({ ...s, won: s.won + 1 }));
    } else {
      setResult("Computer Wint!");
      setScore(s => ({ ...s, lost: s.lost + 1 }));
    }
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
  };

  return (
    <GameLayout title="Steen Papier Schaar" description="Kies je wapen en versla de computer.">
      <div className="flex flex-col items-center w-full max-w-lg">
        <div className="flex gap-8 mb-12 text-center">
          <div>
            <div className="text-3xl font-bold text-emerald-400">{score.won}</div>
            <div className="text-sm text-slate-400">Wins</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-rose-400">{score.lost}</div>
            <div className="text-sm text-slate-400">Losses</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-400">{score.draw}</div>
            <div className="text-sm text-slate-400">Draws</div>
          </div>
        </div>

        {!playerChoice ? (
          <div className="w-full">
            <h2 className="text-2xl font-display font-semibold text-center mb-6">Maak je keuze:</h2>
            <div className="grid grid-cols-3 gap-4">
              {CHOICES.map((choice) => (
                <motion.button
                  key={choice.id}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => playGame(choice.id)}
                  className="bg-slate-800 border border-slate-700 hover:border-indigo-500 rounded-2xl p-6 flex flex-col items-center gap-4 transition-colors"
                >
                  <choice.icon className="w-12 h-12 text-slate-300" />
                  <span className="font-medium text-slate-200">{choice.name}</span>
                </motion.button>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center">
            <div className="text-3xl font-display font-bold text-indigo-400 mb-10">
              {result}
            </div>
            
            <div className="flex justify-center items-center gap-8 md:gap-16 w-full mb-12">
              <div className="flex flex-col items-center gap-4">
                <span className="text-slate-400">Jij koos</span>
                <div className="w-24 h-24 bg-indigo-600/20 border border-indigo-500 rounded-2xl flex items-center justify-center">
                  {playerChoice && (() => {
                    const C = CHOICES.find(c => c.id === playerChoice)!.icon;
                    return <C className="w-12 h-12 text-indigo-400" />;
                  })()}
                </div>
              </div>
              
              <div className="text-2xl font-bold text-slate-500">VS</div>

              <div className="flex flex-col items-center gap-4">
                <span className="text-slate-400">Computer</span>
                <div className="w-24 h-24 bg-rose-600/20 border border-rose-500 rounded-2xl flex items-center justify-center">
                  {computerChoice && (() => {
                    const C = CHOICES.find(c => c.id === computerChoice)!.icon;
                    return <C className="w-12 h-12 text-rose-400" />;
                  })()}
                </div>
              </div>
            </div>

            <button
              onClick={resetGame}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-medium transition-colors"
            >
              Nog Een Keer
            </button>
          </div>
        )}
      </div>
    </GameLayout>
  );
}
