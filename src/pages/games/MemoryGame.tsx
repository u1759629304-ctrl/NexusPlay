import { useState, useEffect } from "react";
import { GameLayout } from "@/components/layout/GameLayout";
import { RotateCcw, Ghost, Flame, Zap, Droplets, Snowflake, Sparkles, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";

const CARD_ICONS = [Ghost, Flame, Zap, Droplets, Snowflake, Sparkles, Moon, Sun];

export function MemoryGame() {
  const [cards, setCards] = useState<{id: number, iconIndex: number, isFlipped: boolean, isMatched: boolean}[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const iconPairs = [...Array(8).keys(), ...Array(8).keys()];
    const shuffled = iconPairs
      .sort(() => Math.random() - 0.5)
      .map((iconIndex, index) => ({
        id: index,
        iconIndex,
        isFlipped: false,
        isMatched: false
      }));
    setCards(shuffled);
    setFlippedIndices([]);
    setMoves(0);
    setWon(false);
  };

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlippedIndices = [...flippedIndices, index];
    setFlippedIndices(newFlippedIndices);

    if (newFlippedIndices.length === 2) {
      setMoves(moves + 1);
      const [firstIndex, secondIndex] = newFlippedIndices;
      
      if (cards[firstIndex].iconIndex === cards[secondIndex].iconIndex) {
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstIndex].isMatched = true;
          matchedCards[secondIndex].isMatched = true;
          setCards(matchedCards);
          setFlippedIndices([]);
          
          if (matchedCards.every(c => c.isMatched)) {
            setWon(true);
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[firstIndex].isFlipped = false;
          resetCards[secondIndex].isFlipped = false;
          setCards(resetCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  return (
    <GameLayout title="Geheugen Spel" description="Deel de kaarten en vind de paren!">
      <div className="flex flex-col items-center w-full max-w-2xl">
        <div className="flex justify-between w-full mb-6 px-4">
          <div className="text-lg font-medium text-slate-300">Zetten: <span className="text-indigo-400">{moves}</span></div>
          {won && <div className="text-lg font-bold text-emerald-400">Jij wint!</div>}
        </div>
        
        <div className="grid grid-cols-4 gap-2 sm:gap-4 mb-8 w-full">
          {cards.map((card, i) => {
            const IconComponent = CARD_ICONS[card.iconIndex];
            return (
              <motion.button
                key={card.id}
                whileHover={!card.isFlipped && !card.isMatched ? { scale: 1.05 } : {}}
                whileTap={!card.isFlipped && !card.isMatched ? { scale: 0.95 } : {}}
                className={`w-full aspect-square rounded-xl flex items-center justify-center shadow-md transition-colors ${
                  card.isFlipped || card.isMatched 
                    ? 'bg-indigo-600 border border-indigo-500' 
                    : 'bg-slate-800 border border-slate-700 hover:bg-slate-700'
                }`}
                onClick={() => handleCardClick(i)}
              >
                {(card.isFlipped || card.isMatched) && (
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                  >
                    <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>

        <button 
          onClick={initializeGame}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-6 py-3 rounded-xl font-medium transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          {won ? "Nog Een Keer" : "Herstarten"}
        </button>
      </div>
    </GameLayout>
  );
}
