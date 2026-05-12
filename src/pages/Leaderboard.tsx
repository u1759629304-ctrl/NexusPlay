import { PageTransition } from "@/components/shared/PageTransition";
import { Link } from "react-router-dom";
import { GAME_LIST } from "@/lib/games";

export function Leaderboard() {
  // Mock leaderboard data
  const mockLeaders = [
    { name: "ProGamer99", score: 14200, game: "Snake" },
    { name: "NoScopeKing", score: 85, game: "Type Kampioen" },
    { name: "Alice", score: 120, game: "Bommenveger" },
    { name: "Bob", score: 450, game: "Reactie Tester" },
    { name: "Charlie", score: 25, game: "Simon Zegt" },
  ].sort((a, b) => b.score - a.score);

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-display font-bold mb-4">🏆 Hall of Fame</h1>
            <p className="text-slate-400">De beste spelers van NexusPlay. Denk jij dat je ze kan verslaan?</p>
          </div>
          <Link to="/games" className="shrink-0 bg-slate-800 hover:bg-slate-700 text-slate-200 px-6 py-3 rounded-xl font-medium transition-colors">
            Spel Kiezen
          </Link>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/50 border-b border-slate-800">
                  <th className="py-4 px-6 font-display font-semibold text-slate-300">Positie</th>
                  <th className="py-4 px-6 font-display font-semibold text-slate-300">Speler</th>
                  <th className="py-4 px-6 font-display font-semibold text-slate-300">Hoogste Score</th>
                  <th className="py-4 px-6 font-display font-semibold text-slate-300">Spel</th>
                </tr>
              </thead>
              <tbody>
                {mockLeaders.map((leader, index) => (
                  <tr key={index} className="border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors">
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                        index === 0 ? "bg-amber-500/20 text-amber-400" :
                        index === 1 ? "bg-slate-400/20 text-slate-300" :
                        index === 2 ? "bg-amber-700/20 text-amber-600" : "bg-slate-800 text-slate-500"
                      }`}>
                        {index + 1}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-medium text-slate-200">{leader.name}</td>
                    <td className="py-4 px-6 text-indigo-400 font-mono">{leader.score.toLocaleString()}</td>
                    <td className="py-4 px-6 text-slate-400 text-sm whitespace-nowrap">{leader.game}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6 text-center text-sm text-slate-500 border-t border-slate-800">
            Speel een willekeurig spel en log in (binnenkort!) om je eigen score op te slaan.
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
