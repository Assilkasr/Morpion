import { useState, useEffect } from 'react';

export default function Game({ gameId, user, mode, onGameEnd }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(mode === 'multiplayer');
  const [error, setError] = useState('');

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

  const fetchGame = async () => {
    if (mode !== 'multiplayer') return;
    try {
      const res = await fetch(`/api/game/status?gameId=${gameId}`);
      const data = await res.json();
      if (res.ok) {
        setGame(data.game);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to fetch game');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (mode === 'multiplayer') {
      fetchGame();
      const interval = setInterval(fetchGame, 2000); // Poll every 2 seconds
      return () => clearInterval(interval);
    }
  }, [gameId, mode]);

  const handleClick = async (index) => {
    if (mode === 'multiplayer') {
      if (!game || game.winner || game.board[index] !== '-') return;

      try {
        const res = await fetch('/api/game/move', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ gameId, userId: user.id, position: index }),
        });
        const data = await res.json();
        if (res.ok) {
          setGame(data.game);
          if (data.game.winner) {
            const result = data.game.winner === user.id ? 'win' : 'loss';
            onGameEnd(result);
          } else if (!data.game.board.includes('-')) {
            onGameEnd('draw');
          }
        } else {
          setError(data.error);
        }
      } catch (err) {
        setError('Failed to make move');
      }
    } else {
      // Bot mode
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

      setCurrentPlayer('O');
    }
  };

  useEffect(() => {
    if (mode === 'bot' && currentPlayer === 'O' && !winner && !isDraw) {
      // Simple bot: random empty cell
      const emptyCells = board.map((cell, index) => cell === null ? index : null).filter(index => index !== null);
      if (emptyCells.length > 0) {
        const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        setTimeout(() => {
          const newBoard = [...board];
          newBoard[randomIndex] = 'O';
          setBoard(newBoard);

          const win = checkWinner(newBoard);
          if (win) {
            setWinner(win);
            onGameEnd('loss');
            return;
          }
          if (newBoard.every(cell => cell)) {
            setIsDraw(true);
            onGameEnd('draw');
            return;
          }

          setCurrentPlayer('X');
        }, 500); // Delay for bot move
      }
    }
  }, [currentPlayer, board, winner, isDraw, mode]);

  if (loading) return <p>Loading game...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const displayBoard = mode === 'multiplayer' ? (game ? game.board.split('') : []) : board;
  const displayWinner = mode === 'multiplayer' ? game?.winner : winner;
  const displayDraw = mode === 'multiplayer' ? (game && !game.winner && !game.board.includes('-')) : isDraw;
  const isMyTurn = mode === 'multiplayer' ? (game ? game.turn === user.id : false) : currentPlayer === 'X';

  return (
    <div className="text-center">
      <h2 className="text-2xl mb-4">
        {mode === 'bot' ? 'Playing vs Bot' : `Game ID: ${gameId}`}
      </h2>
      {mode === 'multiplayer' && !game?.playerO && <p>Waiting for opponent...</p>}
      {mode === 'multiplayer' && game?.playerO && !displayWinner && <p>Turn: {isMyTurn ? 'Your turn' : 'Opponent\'s turn'}</p>}
      {mode === 'bot' && !displayWinner && !displayDraw && <p>Turn: {currentPlayer === 'X' ? 'Your turn' : 'Bot\'s turn'}</p>}
      <div className="grid grid-cols-3 gap-2 w-64 mx-auto mb-4">
        {displayBoard.map((cell, index) => (
          <button
            key={index}
            className="btn btn-outline w-20 h-20 text-4xl"
            onClick={() => handleClick(index)}
            disabled={
              mode === 'multiplayer'
                ? (!isMyTurn || cell !== '-' || displayWinner)
                : (cell || displayWinner || displayDraw || currentPlayer === 'O')
            }
          >
            {cell === '-' || cell === null ? '' : cell}
          </button>
        ))}
      </div>
      {displayWinner && <p className="text-xl">Winner: {mode === 'multiplayer' ? (displayWinner === user.id ? 'You' : 'Opponent') : (displayWinner === 'X' ? 'You' : 'Bot')}</p>}
      {displayDraw && <p className="text-xl">It&apos;s a draw!</p>}
    </div>
  );
}
