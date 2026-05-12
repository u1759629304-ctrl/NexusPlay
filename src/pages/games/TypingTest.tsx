import { useState, useEffect, useRef } from "react";
import { GameLayout } from "@/components/layout/GameLayout";

export function TypingTest() {
  const wordsList = "appel boom kat hond huis fiets auto regen zon ster wolk muis keyboard scherm tafel stoel water vuur lucht kasteel droom nacht dag licht boek letter woord muziek ritme klank zang vogel vis bloem blad tak wortel zand steen berg rivier zee oceaan eiland schip boot haven brug weg pad bos veld".split(" ");
  
  const [words, setWords] = useState<string[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [correctWords, setCorrectWords] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    // Generate random words
    let newWords = [];
    for(let i=0; i<100; i++) {
      newWords.push(wordsList[Math.floor(Math.random() * wordsList.length)]);
    }
    setWords(newWords);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (playing && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setPlaying(false);
    }
    return () => clearInterval(timer);
  }, [playing, timeLeft]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (!started && val.length > 0) {
      setStarted(true);
      setPlaying(true);
    }

    if (val.endsWith(" ")) {
      // Word completed
      const wordTyped = val.trim();
      if (wordTyped === words[currentWordIndex]) {
        setCorrectWords(c => c + 1);
      }
      setCurrentWordIndex(i => i + 1);
      setInputVal("");
    } else {
      setInputVal(val);
    }
  };

  const restart = () => {
    setStarted(false);
    setPlaying(false);
    setTimeLeft(60);
    setCorrectWords(0);
    setCurrentWordIndex(0);
    setInputVal("");
    let newWords = [];
    for(let i=0; i<100; i++) {
      newWords.push(wordsList[Math.floor(Math.random() * wordsList.length)]);
    }
    setWords(newWords);
  };

  return (
    <GameLayout title="Type Kampioen" description="Typ de woorden zo snel mogelijk over. Start met typen om de timer te starten.">
      <div className="flex flex-col items-center w-full max-w-3xl">
        
        <div className="flex justify-between w-full mb-6 font-display font-bold text-xl px-4">
          <div className="text-indigo-400">Score: {correctWords} wpm</div>
          <div className="text-slate-400">Tijd: <span className={timeLeft <= 10 ? 'text-rose-400' : 'text-slate-200'}>{timeLeft}s</span></div>
        </div>

        {timeLeft === 0 ? (
          <div className="text-center w-full bg-slate-900 border border-slate-700 p-8 rounded-3xl">
            <h2 className="text-3xl font-bold text-emerald-400 mb-2">Tijd is op!</h2>
            <p className="text-slate-300 text-lg mb-6">Je eindscore is {correctWords} woorden per minuut.</p>
            <button onClick={restart} className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-medium">Nog Een Keer</button>
          </div>
        ) : (
          <div className="w-full">
            <div className="bg-slate-900 border border-slate-700 p-6 sm:p-8 rounded-3xl mb-8 leading-loose text-2xl font-mono relative overflow-hidden h-40">
              <div className="absolute inset-x-8 top-8">
                {words.map((word, i) => {
                  let color = "text-slate-500"; // upcoming
                  if (i < currentWordIndex) color = "text-emerald-400 opacity-50"; // completed
                  else if (i === currentWordIndex) color = "text-slate-100 bg-slate-800 rounded px-1"; // current
                  
                  // Simple hacky way to prevent list from running out of view:
                  if (i < currentWordIndex - 5) return null;
                  if (i > currentWordIndex + 20) return null;

                  return (
                    <span key={i} className={`mr-4 transition-colors ${color}`}>{word}</span>
                  );
                })}
              </div>
            </div>

            <input 
              type="text"
              value={inputVal}
              onChange={handleChange}
              disabled={timeLeft === 0}
              autoFocus
              className="w-full bg-slate-950 border-2 border-slate-700 focus:border-indigo-500 rounded-2xl px-6 py-4 text-2xl text-slate-100 placeholder-slate-600 focus:outline-none transition-colors"
              placeholder="Typ hier..."
            />
          </div>
        )}
      </div>
    </GameLayout>
  );
}
