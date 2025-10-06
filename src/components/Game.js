import { useState, useEffect } from 'react';

export default function Game({ mode, opponent, onGameEnd }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);

  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const win = checkWinner(newBoard);
    if (win) {
      setWinner(win);
      onGameEnd(win === 'X' ? 'win' : 'loss');
      return;
    }
    if (newBoard.every(cell => cell)) {
      setIsDraw(true);
      onGameEnd('draw');
      return;
    }

    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
  };

  useEffect(() => {
    if (mode === 'bot' && currentPlayer === 'O' && !winner && !isDraw) {
      const emptyCells = board.map((cell, index) => cell === null ? index : null).filter(index => index !== null);
      if (emptyCells.length > 0) {
        const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        setTimeout(() => handleClick(randomIndex), 500);
      }
    }
  }, [currentPlayer, board, winner, isDraw, mode]);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setIsDraw(false);
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl mb-4">
        {mode === 'bot' ? `Jouer contre ${opponent}` : `Jouer contre ${opponent}`}
      </h2>
      <div className="grid grid-cols-3 gap-2 w-64 mx-auto mb-4">
        {board.map((cell, index) => (
          <button
            key={index}
            className="btn btn-outline w-20 h-20 text-4xl"
            onClick={() => handleClick(index)}
            disabled={cell || winner || isDraw || (mode === 'bot' && currentPlayer === 'O')}
          >
            {cell}
          </button>
        ))}
      </div>
      {winner && <p className="text-xl">Gagnant: {winner === 'X' ? 'Vous' : opponent}</p>}
      {isDraw && <p className="text-xl">Égalité!</p>}
      {!winner && !isDraw && <p className="text-xl">Joueur actuel: {currentPlayer === 'X' ? 'Vous' : opponent}</p>}
      <button className="btn btn-primary mt-4" onClick={resetGame}>Nouvelle Partie</button>
    </div>
  );
}
