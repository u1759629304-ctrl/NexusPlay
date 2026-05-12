import { useState } from "react";
import { GameLayout } from "@/components/layout/GameLayout";
import { RotateCcw } from "lucide-react";
import { motion } from "motion/react";

export function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const calculateWinner = (squares: any[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);

  let status;
  if (winner) status = `Winnaar: ${winner}`;
  else if (isDraw) status = "Gelijkspel!";
  else status = `Volgende speler: ${xIsNext ? "X" : "O"}`;

  const handleClick = (i: number) => {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = xIsNext ? "X" : "O";
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  return (
    <GameLayout title="Boter Kaas en Eieren" description="Probeer drie op een rij te krijgen.">
      <div className="flex flex-col items-center">
        <div className={`text-2xl font-display font-semibold mb-8 ${winner ? 'text-indigo-400' : 'text-slate-200'}`}>
          {status}
        </div>
        
        <div className="grid grid-cols-3 gap-3 mb-8 bg-slate-800 p-3 rounded-2xl">
          {board.map((square, i) => (
            <motion.button
              key={i}
              whileHover={!square && !winner ? { scale: 1.05, backgroundColor: "#334155" } : {}}
              whileTap={!square && !winner ? { scale: 0.95 } : {}}
              className="w-24 h-24 sm:w-32 sm:h-32 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center text-5xl font-display font-bold shadow-lg"
              onClick={() => handleClick(i)}
            >
              <span className={square === "X" ? "text-indigo-400" : "text-cyan-400"}>
                {square}
              </span>
            </motion.button>
          ))}
        </div>

        <button 
          onClick={resetGame}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-6 py-3 rounded-xl font-medium transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          Opnieuw Spelen
        </button>
      </div>
    </GameLayout>
  );
}
