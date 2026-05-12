import { Link } from "react-router-dom";
import { Gamepad2, Github, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <Gamepad2 className="h-6 w-6 text-indigo-500" />
              <span className="font-display text-xl font-bold tracking-tight">NexusPlay</span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm">
              Het ultieme gaming platform voor snelle, leuke en uitdagende minigames. Speel direct in je browser en versla je highscores.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-display font-semibold mb-4 text-slate-200">Platform</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/games" className="hover:text-indigo-400 transition-colors">Alle Spellen</Link></li>
              <li><Link to="/leaderboard" className="hover:text-indigo-400 transition-colors">Leaderboard</Link></li>
              <li><Link to="/updates" className="hover:text-indigo-400 transition-colors">Laatste Updates</Link></li>
              <li><Link to="/about" className="hover:text-indigo-400 transition-colors">Over Ons</Link></li>
              <li><Link to="/faq" className="hover:text-indigo-400 transition-colors">Veelgestelde Vragen</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display font-semibold mb-4 text-slate-200">Juridisch</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/privacy" className="hover:text-indigo-400 transition-colors">Privacybeleid</Link></li>
              <li><Link to="/terms" className="hover:text-indigo-400 transition-colors">Gebruiksvoorwaarden</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} NexusPlay. Alle rechten voorbehouden.
        </div>
      </div>
    </footer>
  );
}
