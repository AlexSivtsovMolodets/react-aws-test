import { useState } from 'react'
import './App.css'

function Square({ value, onClick, isWinning }) {
  return (
    <button
      className={`square ${isWinning ? 'winning' : ''}`}
      onClick={onClick}
    >
      {value}
    </button>
  )
}

function Board({ squares, onClick, winningLine }) {
  const renderSquare = (i) => {
    return (
      <Square
        key={i}
        value={squares[i]}
        onClick={() => onClick(i)}
        isWinning={winningLine && winningLine.includes(i)}
      />
    )
  }

  return (
    <div className="board">
      {[0, 1, 2].map(row => (
        <div key={row} className="board-row">
          {[0, 1, 2].map(col => renderSquare(row * 3 + col))}
        </div>
      ))}
    </div>
  )
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] }
    }
  }
  return null
}

function App() {
  const [history, setHistory] = useState([Array(9).fill(null)])
  const [currentMove, setCurrentMove] = useState(0)
  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove]

  const result = calculateWinner(currentSquares)
  const winner = result?.winner
  const winningLine = result?.line

  let status
  if (winner) {
    status = `Победитель: ${winner}`
  } else if (currentSquares.every(square => square !== null)) {
    status = 'Ничья!'
  } else {
    status = `Следующий ход: ${xIsNext ? 'X' : 'O'}`
  }

  function handleClick(i) {
    if (currentSquares[i] || winner) {
      return
    }

    const nextSquares = currentSquares.slice()
    nextSquares[i] = xIsNext ? 'X' : 'O'

    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1)
  }

  function jumpTo(move) {
    setCurrentMove(move)
  }

  function resetGame() {
    setHistory([Array(9).fill(null)])
    setCurrentMove(0)
  }

  const moves = history.map((squares, move) => {
    const description = move > 0 ? `Перейти к ходу #${move}` : 'В начало игры'
    return (
      <li key={move}>
        <button
          className={`history-btn ${move === currentMove ? 'current' : ''}`}
          onClick={() => jumpTo(move)}
        >
          {description}
        </button>
      </li>
    )
  })

  return (
    <div className="game">
      <h1>Крестики-Нолики</h1>
      <div className="game-container">
        <div className="game-board">
          <Board
            squares={currentSquares}
            onClick={handleClick}
            winningLine={winningLine}
          />
        </div>
        <div className="game-info">
          <div className={`status ${winner ? 'winner' : ''}`}>{status}</div>
          <button className="reset-btn" onClick={resetGame}>
            Новая игра
          </button>
          <div className="history">
            <h3>История ходов</h3>
            <ol>{moves}</ol>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
