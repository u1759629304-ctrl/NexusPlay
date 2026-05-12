/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RootLayout } from "./components/layout/RootLayout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Privacy } from "./pages/Privacy";
import { Terms } from "./pages/Terms";
import { Faq } from "./pages/Faq";
import { Updates } from "./pages/Updates";
import { GamesOverview } from "./pages/Games";
import { Leaderboard } from "./pages/Leaderboard";

// Games
import { TicTacToe } from "./pages/games/TicTacToe";
import { MemoryGame } from "./pages/games/MemoryGame";
import { Clicker } from "./pages/games/Clicker";
import { RockPaperScissors } from "./pages/games/RockPaperScissors";
import { ReactionGame } from "./pages/games/ReactionGame";
import { NumberGuess } from "./pages/games/NumberGuess";
import { ColorMatch } from "./pages/games/ColorMatch";
import { MathSprint } from "./pages/games/MathSprint";
import { SimonSays } from "./pages/games/SimonSays";
import { Minesweeper } from "./pages/games/Minesweeper";
import { SnakeGame } from "./pages/games/SnakeGame";
import { TypingTest } from "./pages/games/TypingTest";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="faq" element={<Faq />} />
          <Route path="updates" element={<Updates />} />
          <Route path="games" element={<GamesOverview />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          
          {/* Game Routes Go Here */}
          <Route path="games/tictactoe" element={<TicTacToe />} />
          <Route path="games/memory" element={<MemoryGame />} />
          <Route path="games/clicker" element={<Clicker />} />
          <Route path="games/rps" element={<RockPaperScissors />} />
          <Route path="games/reaction" element={<ReactionGame />} />
          <Route path="games/numberguess" element={<NumberGuess />} />
          <Route path="games/colormatch" element={<ColorMatch />} />
          <Route path="games/mathsprint" element={<MathSprint />} />
          <Route path="games/simonsays" element={<SimonSays />} />
          <Route path="games/minesweeper" element={<Minesweeper />} />
          <Route path="games/snake" element={<SnakeGame />} />
          <Route path="games/typing" element={<TypingTest />} />

          <Route path="*" element={
            <div className="flex-1 flex items-center justify-center flex-col text-center p-8">
              <h1 className="text-6xl font-display font-bold text-indigo-500 mb-4">404</h1>
              <p className="text-xl text-slate-400 mb-8">Oeps! Pagina niet gevonden.</p>
              <a href="/" className="bg-slate-800 text-white px-6 py-3 rounded-xl hover:bg-slate-700 transition">Terug naar Home</a>
            </div>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
