import React, { useState, useEffect, useCallback } from 'react';
import { Player, GameMode, BoardState, WinnerInfo } from './types';
import { WINNING_COMBINATIONS, THEME } from './constants';
import { getBestMove } from './services/geminiService';
import Square from './components/Square';
import ResultModal from './components/ResultModal';

const App: React.FC = () => {
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [isHeroNext, setIsHeroNext] = useState<boolean>(true); // Hero (X) starts
  const [gameMode, setGameMode] = useState<GameMode>(GameMode.PVE);
  const [winnerInfo, setWinnerInfo] = useState<WinnerInfo>({ winner: null, line: null });
  const [isThinking, setIsThinking] = useState<boolean>(false);

  const checkWinner = useCallback((currentBoard: BoardState): WinnerInfo => {
    for (const combo of WINNING_COMBINATIONS) {
      const [a, b, c] = combo;
      if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
        return { winner: currentBoard[a], line: combo };
      }
    }
    if (!currentBoard.includes(null)) {
      return { winner: 'DRAW', line: null };
    }
    return { winner: null, line: null };
  }, []);

  const handleSquareClick = async (index: number) => {
    if (board[index] || winnerInfo.winner || isThinking) return;

    const newBoard = [...board];
    newBoard[index] = isHeroNext ? Player.HERO : Player.VILLAIN;
    setBoard(newBoard);

    const result = checkWinner(newBoard);
    setWinnerInfo(result);

    if (!result.winner) {
      setIsHeroNext(!isHeroNext);
    }
  };

  // AI Turn Effect
  useEffect(() => {
    if (
      gameMode === GameMode.PVE && 
      !isHeroNext && 
      !winnerInfo.winner
    ) {
      const makeAiMove = async () => {
        setIsThinking(true);
        // Artificial delay for dramatic effect
        await new Promise(resolve => setTimeout(resolve, 600));
        
        const moveIndex = await getBestMove(board);
        
        if (moveIndex !== -1 && !board[moveIndex]) {
            setBoard(prev => {
                const newBoard = [...prev];
                newBoard[moveIndex] = Player.VILLAIN;
                // Check winner immediately after AI moves inside the state update to ensure consistency
                const result = checkWinner(newBoard);
                setWinnerInfo(result);
                return newBoard;
            });
            setIsHeroNext(true);
        }
        setIsThinking(false);
      };
      makeAiMove();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHeroNext, gameMode, winnerInfo.winner]); 
  // 'board' is excluded from deps to avoid infinite loop with getBestMove, 
  // but 'isHeroNext' triggers the effect correctly.

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsHeroNext(true);
    setWinnerInfo({ winner: null, line: null });
    setIsThinking(false);
  };

  const switchMode = (mode: GameMode) => {
    setGameMode(mode);
    resetGame();
  };

  const currentPlayer = isHeroNext ? Player.HERO : Player.VILLAIN;
  const statusColor = isHeroNext ? 'text-green-600' : 'text-purple-600';
  const statusName = isHeroNext ? THEME.hero.name : THEME.villain.name;

  return (
    <div className="min-h-screen bg-dot-pattern flex flex-col items-center py-8 px-4 relative overflow-hidden">
      
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-6xl sm:text-7xl comic-font text-yellow-400 comic-shadow stroke-black mb-2 transform -rotate-2">
          PLUS ULTRA!
        </h1>
        <h2 className="text-2xl font-bold text-gray-700 bg-white inline-block px-4 py-1 comic-box -rotate-1">
          JOGO DA VELHA
        </h2>
      </header>

      {/* Game Controls */}
      <div className="mb-8 flex gap-4">
        <button
          onClick={() => switchMode(GameMode.PVE)}
          className={`px-6 py-2 font-bold border-2 border-black comic-box transition-transform active:scale-95 ${
            gameMode === GameMode.PVE ? 'bg-yellow-400 -translate-y-1' : 'bg-white text-gray-500'
          }`}
        >
          Vs Vilão (IA)
        </button>
        <button
          onClick={() => switchMode(GameMode.PVP)}
          className={`px-6 py-2 font-bold border-2 border-black comic-box transition-transform active:scale-95 ${
            gameMode === GameMode.PVP ? 'bg-blue-400 text-white -translate-y-1' : 'bg-white text-gray-500'
          }`}
        >
          Vs Amigo
        </button>
      </div>

      {/* Status Bar */}
      <div className="mb-8 w-full max-w-md">
        <div className="bg-white comic-box p-4 flex justify-between items-center relative">
          <div className="text-lg font-bold uppercase">
            Vez de: <span className={`${statusColor} ml-2 text-xl`}>{statusName}</span>
          </div>
          {isThinking && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-black text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
              <span>PLANEJANDO ATAQUE...</span>
            </div>
          )}
        </div>
      </div>

      {/* Board */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 bg-black p-2 sm:p-4 comic-box rotate-1">
        {board.map((value, index) => (
          <Square
            key={index}
            value={value}
            onClick={() => handleSquareClick(index)}
            isWinningSquare={winnerInfo.line?.includes(index) ?? false}
            disabled={!!value || !!winnerInfo.winner || (gameMode === GameMode.PVE && !isHeroNext)}
          />
        ))}
      </div>

      {/* Instructions / Footer */}
      <div className="mt-12 max-w-lg text-center text-gray-500 text-sm font-medium bg-white/80 p-4 rounded-lg backdrop-blur-sm border border-gray-300">
        <p>Derrote a Liga dos Vilões! Use seu Smash para vencer.</p>
        <p className="mt-2 text-xs">Powered by Google Gemini AI</p>
      </div>

      {/* Result Modal */}
      <ResultModal winner={winnerInfo.winner} onReset={resetGame} />

      {/* Decorative Elements - Background Shapes */}
      <div className="absolute top-20 left-5 w-32 h-32 bg-yellow-300 rounded-full blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-20 right-5 w-48 h-48 bg-green-300 rounded-full blur-3xl opacity-30 -z-10"></div>
    </div>
  );
};

export default App;