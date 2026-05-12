import { PageTransition } from "@/components/shared/PageTransition";
import { Link } from "react-router-dom";
import { Gamepad2, Zap, Shield, Sparkles, ChevronRight, Trophy } from "lucide-react";
import { motion } from "motion/react";

export function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden flex flex-col justify-center min-h-[80vh]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950 -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-8 border border-indigo-500/20">
              <Sparkles className="w-4 h-4" />
              <span>Nieuw Speelplatform gelanceerd!</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold whitespace-pre-wrap leading-tight mb-6">
              Speel meer dan <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">10 spellen</span><br />
              Helemaal gratis.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Klaar voor actie? Ontdek fantastische minigames, verbeter je vaardigheden, en versla de highscores. Perfect voor even tussendoor of uren speelplezier.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/games" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-medium text-lg transition-all hover:scale-105 active:scale-95"
              >
                <Gamepad2 className="w-5 h-5" />
                Spellen Bekijken
              </Link>
              <Link 
                to="/about" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-2xl font-medium text-lg transition-all"
              >
                Ontdek Meer
                <ChevronRight className="w-5 h-5 opacity-70" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Waarom NexusPlay?</h2>
            <p className="text-slate-400 max-w-xl mx-auto">De beste prestaties, strak thema, en eindeloos vermaak.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-slate-950 p-8 rounded-3xl border border-slate-800 box-border"
            >
              <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-indigo-400" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">Bliksemsnel</h3>
              <p className="text-slate-400">Direct laden zonder wachttijden. Optimalisatie van topniveau zodat je meteen in actie komt.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-slate-950 p-8 rounded-3xl border border-slate-800"
            >
              <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-6">
                <Trophy className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">Leaderboards</h3>
              <p className="text-slate-400">Bewijs dat jij de beste bent. Versla records van anderen over 10 verschillende spellen heen.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-slate-950 p-8 rounded-3xl border border-slate-800"
            >
              <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">Veilig & Privé</h3>
              <p className="text-slate-400">Geen opdringerige advertenties of onnodige tracking. Gewoon pure gaming in een strak donker jasje.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
