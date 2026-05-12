import { useState } from "react";
import { GameLayout } from "@/components/layout/GameLayout";

interface Cell {
  x: number;
  y: number;
  isBomb: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborBombs: number;
}

const ROWS = 10;
const COLS = 10;
const BOMBS = 15;

export function Minesweeper() {
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const createGrid = (firstClickX: number, firstClickY: number) => {
    let newGrid: Cell[][] = [];
    for(let i=0; i<ROWS; i++){
      let row = [];
      for(let j=0; j<COLS; j++){
        row.push({ x: i, y: j, isBomb: false, isRevealed: false, isFlagged: false, neighborBombs: 0 });
      }
      newGrid.push(row);
    }

    let bombsPlaced = 0;
    while(bombsPlaced < BOMBS){
      const rx = Math.floor(Math.random() * ROWS);
      const ry = Math.floor(Math.random() * COLS);
      // Don't place bomb on first click or if already a bomb
      if (!newGrid[rx][ry].isBomb && !(rx === firstClickX && ry === firstClickY)) {
        newGrid[rx][ry].isBomb = true;
        bombsPlaced++;
      }
    }

    // calculate neighbors
    const dirs = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
    for(let i=0; i<ROWS; i++){
      for(let j=0; j<COLS; j++){
        if(!newGrid[i][j].isBomb) {
          let count = 0;
          dirs.forEach(([dx, dy]) => {
            const nx = i + dx;
            const ny = j + dy;
            if (nx >= 0 && nx < ROWS && ny >= 0 && ny < COLS && newGrid[nx][ny].isBomb) {
              count++;
            }
          });
          newGrid[i][j].neighborBombs = count;
        }
      }
    }
    return newGrid;
  };

  const getInitialGrid = () => {
    let newGrid: Cell[][] = [];
    for(let i=0; i<ROWS; i++){
      let row = [];
      for(let j=0; j<COLS; j++){
        row.push({ x: i, y: j, isBomb: false, isRevealed: false, isFlagged: false, neighborBombs: 0 });
      }
      newGrid.push(row);
    }
    return newGrid;
  };

  // Initialize display grid
  if (grid.length === 0 && !initialized) {
    setGrid(getInitialGrid());
  }

  const revealCell = (r: number, c: number) => {
    if (gameOver || won) return;
    
    let currentGrid = [...grid];
    
    if (!initialized) {
      currentGrid = createGrid(r, c);
      setGrid(currentGrid);
      setInitialized(true);
    }

    if (currentGrid[r][c].isRevealed || currentGrid[r][c].isFlagged) return;

    if (currentGrid[r][c].isBomb) {
      // Boom
      setGameOver(true);
      const newGrid = currentGrid.map(row => row.map(cell => cell.isBomb ? { ...cell, isRevealed: true } : cell));
      setGrid(newGrid);
      return;
    }

    const newGrid = [...currentGrid];
    
    // flood fill reveal
    const stack = [[r,c]];
    const dirs = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
    while(stack.length > 0) {
      const [cr, cc] = stack.pop()!;
      if (!newGrid[cr][cc].isRevealed && !newGrid[cr][cc].isFlagged) {
        newGrid[cr][cc].isRevealed = true;
        if (newGrid[cr][cc].neighborBombs === 0) {
          dirs.forEach(([dx, dy]) => {
            const nx = cr + dx;
            const ny = cc + dy;
            if (nx >= 0 && nx < ROWS && ny >= 0 && ny < COLS) {
               stack.push([nx, ny]);
            }
          });
        }
      }
    }
    setGrid(newGrid);

    // check win
    let unrevealedSafe = 0;
    newGrid.forEach(row => row.forEach(cell => {
      if (!cell.isBomb && !cell.isRevealed) unrevealedSafe++;
    }));
    if (unrevealedSafe === 0) setWon(true);
  };

  const toggleFlag = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (gameOver || won || !initialized) return;
    if (grid[r][c].isRevealed) return;
    const newGrid = [...grid];
    newGrid[r][c].isFlagged = !newGrid[r][c].isFlagged;
    setGrid(newGrid);
  };

  const restart = () => {
    setInitialized(false);
    setGameOver(false);
    setWon(false);
    setGrid(getInitialGrid());
  };

  return (
    <GameLayout title="Bommenveger" description="Rechtermuisklik (of lang inhouden) om een vlag te plaatsen.">
      <div className="flex flex-col items-center">
        <div className="mb-6 h-8 text-xl font-bold font-display">
          {gameOver && <span className="text-rose-500">KABOEM! Je bent af.</span>}
          {won && <span className="text-emerald-400">Jij wint! Alle bommen ontweken.</span>}
          {!gameOver && !won && <span className="text-slate-300">Veeg de bommen!</span>}
        </div>

        <div 
          className="grid gap-[2px] bg-slate-700 border-4 border-slate-700 rounded-lg overflow-hidden select-none mb-6"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
          onContextMenu={(e) => e.preventDefault()}
        >
          {grid.map((row, i) => row.map((cell, j) => {
            let content = "";
            let color = "text-slate-300";
            if (cell.isRevealed) {
              if (cell.isBomb) content = "ðŸ’£";
              else if (cell.neighborBombs > 0) {
                content = cell.neighborBombs.toString();
                const colors = ['', 'text-blue-400', 'text-green-400', 'text-red-400', 'text-purple-400', 'text-yellow-400', 'text-cyan-400', 'text-pink-400', 'text-gray-400'];
                color = colors[cell.neighborBombs];
              }
            } else if (cell.isFlagged) {
              content = "âš‘";
              color = "text-red-500";
            }

            return (
              <div 
                key={`${i}-${j}`}
                onClick={() => revealCell(i, j)}
                onContextMenu={(e) => toggleFlag(e, i, j)}
                className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold font-mono text-sm sm:text-base cursor-pointer
                  ${cell.isRevealed ? 'bg-slate-900 border border-slate-800' : 'bg-slate-600 hover:bg-slate-500 border border-slate-500 shadow-sm'}
                  ${color}
                `}
              >
                {/* Fallback text if emojis aren't desired, but minesweeper without flag/bomb icon is hard. I'll use text X for bombs just in case emojis render poorly */}
                {cell.isRevealed && cell.isBomb ? "âœ˜" : cell.isFlagged ? "âš‘" : content}
              </div>
            );
          }))}
        </div>

        {(gameOver || won) && (
          <button onClick={restart} className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-medium">
            Probeer Opnieuw
          </button>
        )}
      </div>
    </GameLayout>
  );
}
