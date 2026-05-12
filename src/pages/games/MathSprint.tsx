import { useState, useEffect } from "react";
import { GameLayout } from "@/components/layout/GameLayout";

export function MathSprint() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [playing, setPlaying] = useState(false);
  const [question, setQuestion] = useState({ text: "", answer: 0 });
  const [inputStr, setInputStr] = useState("");

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (playing && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setPlaying(false);
    }
    return () => clearInterval(timer);
  }, [playing, timeLeft]);

  const generateQuestion = () => {
    const ops = ["+", "-", "*"];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b, ans;
    
    // Scaling difficulty slightly
    if (score < 5) {
      // Very easy
      a = Math.floor(Math.random() * 10) + 1;
      b = Math.floor(Math.random() * 10) + 1;
    } else if (score < 15) {
      // Easy
      a = Math.floor(Math.random() * 20) + 1;
      b = Math.floor(Math.random() * 20) + 1;
    } else {
      // Medium
      a = Math.floor(Math.random() * 50) + 1;
      b = Math.floor(Math.random() * 20) + 1;
    }

    if (op === "+") ans = a + b;
    else if (op === "-") ans = a - b;
    else {
      a = Math.floor(Math.random() * 10) + 1;
      b = Math.floor(Math.random() * 10) + 1;
      ans = a * b;
    }
    
    setQuestion({ text: `${a} ${op} ${b}`, answer: ans });
    setInputStr("");
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(60);
    setPlaying(true);
    generateQuestion();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playing) return;
    
    if (parseInt(inputStr) === question.answer) {
      setScore(s => s + 1);
      generateQuestion();
    } else {
      setInputStr("");
    }
  };

  return (
    <GameLayout title="Snelle Rekenaar" description="Beantwoord zoveel mogelijk wiskunde problemen in 60 seconden.">
      <div className="flex flex-col items-center w-full max-w-sm">
        <div className="flex justify-between w-full mb-8 text-xl font-bold bg-slate-900 border border-slate-700 p-4 rounded-2xl">
          <div className="text-indigo-400">Score: {score}</div>
          <div className={`${timeLeft <= 10 ? 'text-rose-400 animate-pulse' : 'text-slate-200'}`}>Tijd: {timeLeft}s</div>
        </div>

        {!playing ? (
          <div className="text-center w-full">
            {timeLeft === 0 && <div className="text-2xl font-bold text-slate-200 mb-6">Jouw Score: {score}</div>}
            <button onClick={startGame} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-bold text-xl transition-colors">
              Start
            </button>
          </div>
        ) : (
          <form className="w-full flex flex-col items-center" onSubmit={handleSubmit}>
            <div className="text-5xl font-display font-medium text-slate-100 mb-8 tracking-widest bg-slate-800 w-full py-8 text-center rounded-3xl shrink-0">
              {question.text}
            </div>
            
            <input 
              type="number"
              value={inputStr}
              onChange={(e) => setInputStr(e.target.value)}
              className="w-full bg-slate-950 border-2 border-slate-700 rounded-2xl px-6 py-4 text-3xl text-center text-white focus:outline-none focus:border-indigo-500 transition-colors mb-4"
              placeholder="?"
              autoFocus
            />
          </form>
        )}
      </div>
    </GameLayout>
  );
}
