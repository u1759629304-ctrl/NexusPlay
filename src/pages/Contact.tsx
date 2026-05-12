import { PageTransition } from "@/components/shared/PageTransition";
import { Mail, MapPin, Send } from "lucide-react";

export function Contact() {
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-display font-bold mb-8 text-center">Neem Contact Op</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          {/* Info */}
          <div>
            <h2 className="text-2xl font-display font-semibold mb-6">Wij horen graag van je!</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Heb je een vraag over een spel, wil je feedback geven, of heb je een zakelijk voorstel?
              Vul het formulier in of stuur ons direct een berichtje.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center border border-slate-800">
                  <Mail className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium">E-mail</div>
                  <div className="text-slate-200">hallo@nexusplay.nl</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center border border-slate-800">
                  <MapPin className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium">Hoofdkantoor</div>
                  <div className="text-slate-200">Amsterdam, Nederland</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Naam</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="Jouw naam"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">E-mail</label>
                <input 
                  type="email" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="jouw@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Bericht</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                  placeholder="Wat wil je ons vertellen?"
                />
              </div>
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors">
                <Send className="w-5 h-5" />
                Verstuur Bericht
              </button>
            </form>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
