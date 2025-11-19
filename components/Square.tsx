import React from 'react';
import { Player } from '../types';

interface SquareProps {
  value: Player | null;
  onClick: () => void;
  isWinningSquare: boolean;
  disabled: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinningSquare, disabled }) => {
  const baseClasses = "h-24 w-24 sm:h-32 sm:w-32 border-4 text-4xl sm:text-6xl flex items-center justify-center cursor-pointer transition-all duration-200 comic-box font-extrabold comic-font transform active:scale-95";
  
  let colorClasses = "bg-white border-black hover:bg-gray-50";
  let content = null;

  if (value === Player.HERO) {
    colorClasses = "bg-green-100 border-black text-green-600 shadow-[inset_0_0_20px_rgba(34,197,94,0.3)]";
    content = "SMAAAASH!";
  } else if (value === Player.VILLAIN) {
    colorClasses = "bg-purple-100 border-black text-purple-700 shadow-[inset_0_0_20px_rgba(147,51,234,0.3)]";
    content = "DECAY";
  }

  if (isWinningSquare) {
    colorClasses = value === Player.HERO 
      ? "bg-green-400 border-yellow-400 text-white scale-105 z-10 shadow-[0_0_30px_rgba(34,197,94,0.8)]"
      : "bg-purple-500 border-red-500 text-white scale-105 z-10 shadow-[0_0_30px_rgba(147,51,234,0.8)]";
  }

  return (
    <button
      className={`${baseClasses} ${colorClasses} overflow-hidden p-1 leading-none`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className={value ? "animate-[ping_0.2s_ease-in-out]" : ""}>
        {content ? (
          <span className="text-sm sm:text-lg -rotate-12 block drop-shadow-md">
            {content}
          </span>
        ) : null}
      </span>
    </button>
  );
};

export default Square;