import { PageTransition } from "@/components/shared/PageTransition";
import { Link } from "react-router-dom";
import { GAME_LIST } from "@/lib/games";
import * as Icons from "lucide-react";

export function GamesOverview() {
  return (
    <PageTransition>
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Onze Spellen</h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          Kies uit onze selectie van snelle, breinkrakende en behendigheidsspellen. Voltooi challenges en haal de topscore!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GAME_LIST.map((game, i) => {
          // Dynamically get the icon component safely (cast to any for simplicity)
          const IconComponent = (Icons as any)[game.icon] || Icons.Gamepad2;

          return (
            <Link 
              key={game.id} 
              to={`/games/${game.id}`}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:bg-slate-800 transition-all group flex flex-col items-start"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${game.bg}`}>
                <IconComponent className={`w-7 h-7 ${game.color}`} />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">{game.name}</h3>
              <p className="text-slate-400 text-sm">{game.desc}</p>
            </Link>
          );
        })}
      </div>
    </PageTransition>
  );
}
