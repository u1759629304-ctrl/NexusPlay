import { useState, useEffect, useRef, useCallback } from "react";
import { GameLayout } from "@/components/layout/GameLayout";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 15, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prev) => {
      const head = prev[0];
      const newHead = { x: head.x + directionRef.current.x, y: head.y + directionRef.current.y };

      // Check collision with walls
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setGameOver(true);
        return prev;
      }

      // Check collision with self
      if (prev.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prev;
      }

      const newSnake = [newHead, ...prev];

      // Check collision with food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood({
          x: Math.floor(Math.random() * GRID_SIZE),
          y: Math.floor(Math.random() * GRID_SIZE),
        });
      } else {
        newSnake.pop(); // remove tail
      }

      return newSnake;
    });
  }, [food, gameOver, isPaused]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
          if (directionRef.current.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case "ArrowDown":
        case "s":
          if (directionRef.current.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case "ArrowLeft":
        case "a":
          if (directionRef.current.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case "ArrowRight":
        case "d":
          if (directionRef.current.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case " ":
          setIsPaused(p => !p);
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood({
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    });
  };

  return (
    <GameLayout title="Snake" description="Klassieke Snake game. Bestuur met WASD of de pijltjestoetsen. Spatie om te pauzeren.">
      <div className="flex flex-col items-center">
        <div className="mb-6 flex justify-between w-full max-w-sm px-2">
          <div className="text-xl font-bold text-slate-300">Score: <span className="text-emerald-400">{score}</span></div>
          <div className="text-xl font-bold">
            {gameOver && <span className="text-rose-500">Game Over!</span>}
            {isPaused && !gameOver && <span className="text-amber-400">Pauze</span>}
          </div>
        </div>

        <div 
          className="relative bg-slate-950 border-4 border-slate-800 rounded-xl overflow-hidden shadow-xl"
          style={{ width: "300px", height: "300px" }}
        >
          {/* Food */}
          <div 
            className="absolute bg-rose-500 rounded-full"
            style={{ 
              width: "15px", height: "15px", 
              left: `${(food.x / GRID_SIZE) * 100}%`, top: `${(food.y / GRID_SIZE) * 100}%` 
            }}
          />
          
          {/* Snake */}
          {snake.map((segment, i) => (
            <div
              key={i}
              className={`absolute rounded-sm ${i === 0 ? 'bg-emerald-400 z-10' : 'bg-emerald-600'}`}
              style={{ 
                width: "15px", height: "15px", 
                left: `${(segment.x / GRID_SIZE) * 100}%`, top: `${(segment.y / GRID_SIZE) * 100}%` 
              }}
            />
          ))}

          {gameOver && (
            <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center backdrop-blur-sm z-20">
              <h2 className="text-3xl font-display font-bold text-rose-500 mb-4">CRASH!</h2>
              <button onClick={resetGame} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-medium">
                <RotateCcw className="w-4 h-4" />
                Opnieuw
              </button>
            </div>
          )}
        </div>

        {/* Mobile controls */}
        <div className="md:hidden grid grid-cols-3 gap-2 mt-8">
          <div />
          <button onClick={() => { if (direction.y !== 1) setDirection({ x: 0, y: -1 }) }} className="bg-slate-800 p-4 rounded-xl active:bg-slate-700 flex justify-center"><ArrowUp className="w-6 h-6" /></button>
          <div />
          <button onClick={() => { if (direction.x !== 1) setDirection({ x: -1, y: 0 }) }} className="bg-slate-800 p-4 rounded-xl active:bg-slate-700 flex justify-center"><ArrowLeft className="w-6 h-6" /></button>
          <button onClick={() => { if (direction.y !== -1) setDirection({ x: 0, y: 1 }) }} className="bg-slate-800 p-4 rounded-xl active:bg-slate-700 flex justify-center"><ArrowDown className="w-6 h-6" /></button>
          <button onClick={() => { if (direction.x !== -1) setDirection({ x: 1, y: 0 }) }} className="bg-slate-800 p-4 rounded-xl active:bg-slate-700 flex justify-center"><ArrowRight className="w-6 h-6" /></button>
        </div>
      </div>
    </GameLayout>
  );
}
