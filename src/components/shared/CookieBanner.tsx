import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cookie, X } from "lucide-react";
import { Link } from "react-router-dom";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      // Delay showing banner just a bit for smooth load effect
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie_consent", "true");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:max-w-md z-50"
        >
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-2xl flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 opacity-10">
              <Cookie className="w-32 h-32" />
            </div>
            
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex gap-3 items-start relative z-10">
              <Cookie className="w-6 h-6 text-indigo-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-display font-semibold text-slate-200 mb-1">Cookie Melding</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  Wij gebruiken cookies en vergelijkbare trackingsystemen om je ervaring op NexusPlay te verbeteren. Lees meer in ons <Link to="/privacy" className="text-indigo-400 hover:underline">Privacybeleid</Link>.
                </p>
                <div className="flex gap-3">
                  <button 
                    onClick={acceptCookies}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 px-4 rounded-xl transition-colors"
                  >
                    Accepteren
                  </button>
                  <button 
                    onClick={() => setIsVisible(false)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium py-2 px-4 rounded-xl transition-colors"
                  >
                    Afwijzen
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
