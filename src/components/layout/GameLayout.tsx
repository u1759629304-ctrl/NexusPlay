import { PageTransition } from "@/components/shared/PageTransition";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ReactNode } from "react";

interface GameLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function GameLayout({ title, description, children }: GameLayoutProps) {
  return (
    <PageTransition className="flex flex-col flex-1 max-w-5xl">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <Link 
            to="/games" 
            className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Terug naar spellen
          </Link>
          <h1 className="text-3xl font-display font-bold text-slate-100">{title}</h1>
          <p className="text-slate-400 mt-2">{description}</p>
        </div>
      </div>
      
      <div className="w-full flex-1 bg-slate-900/50 rounded-3xl border border-slate-800 p-4 sm:p-8 flex items-center justify-center min-h-[500px]">
        {children}
      </div>
    </PageTransition>
  );
}
