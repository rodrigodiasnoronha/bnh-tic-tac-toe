import React from 'react';
import { Player } from '../types';
import { THEME } from '../constants';

interface ResultModalProps {
  winner: Player | 'DRAW' | null;
  onReset: () => void;
}

const ResultModal: React.FC<ResultModalProps> = ({ winner, onReset }) => {
  if (!winner) return null;

  let title = "";
  let message = "";
  let buttonColor = "bg-blue-500 hover:bg-blue-600";
  let bgColor = "bg-white";

  if (winner === 'DRAW') {
    title = "EMPATE!";
    message = "A batalha foi intensa, mas ninguém cedeu.";
    bgColor = "bg-gray-100";
  } else if (winner === Player.HERO) {
    title = "PLUS ULTRA!";
    message = "Os heróis salvaram o dia!";
    bgColor = "bg-green-50";
    buttonColor = "bg-green-600 hover:bg-green-700";
  } else {
    title = "VILÕES VENCERAM...";
    message = "A sociedade dos heróis caiu.";
    bgColor = "bg-purple-50";
    buttonColor = "bg-purple-600 hover:bg-purple-700";
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/60 backdrop-blur-sm p-4">
      <div className={`${bgColor} comic-box p-8 max-w-md w-full text-center animate-[bounce_0.5s_ease-out]`}>
        <h2 className="text-5xl comic-font comic-shadow text-yellow-400 mb-4 stroke-black tracking-wider">
          {title}
        </h2>
        <p className="text-xl font-bold text-gray-800 mb-8">{message}</p>
        <button
          onClick={onReset}
          className={`${buttonColor} text-white font-bold py-4 px-8 rounded-none comic-box text-xl uppercase tracking-widest transform transition hover:-translate-y-1 hover:shadow-[8px_8px_0px_rgba(0,0,0,0.5)] active:translate-y-0 active:shadow-[4px_4px_0px_black]`}
        >
          Jogar Novamente
        </button>
      </div>
    </div>
  );
};

export default ResultModal;