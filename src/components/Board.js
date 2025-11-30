import React from 'react';
import Square from './Square'; // Importe Square.js

// Função auxiliar para verificar o vencedor
function calculateWinner(squares) { 
    const lines = [ 
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
        [0, 4, 8], [2, 4, 6] 
    ];
    for (let [a, b, c] of lines) { 
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) { 
            return squares[a];
        }
    }
    return null; 
}

function Board({ squares, onPlay, xIsNext }) {
    const nextValue = xIsNext ? "X" : "O"; 
    const winner = calculateWinner(squares); 
    
    const status = winner
        ? `Vencedor: ${winner}`
        : `Próximo jogador: ${nextValue}`;

    function handleClick(i) { 
        if (squares[i] || winner) return; 

        const nextSquares = squares.slice(); 
        nextSquares[i] = nextValue; 
        onPlay(nextSquares); 
    }

    const boardIndices = [[0, 1, 2], [3, 4, 5], [6, 7, 8]];

    return (
        <>
            <div className="status">{status}</div> 
            {boardIndices.map((row, rowIndex) => (
                <div key={rowIndex} className="board-row"> 
                    {row.map(i => (
                        <Square 
                            key={i} 
                            value={squares[i]} 
                            onClick={() => handleClick(i)} 
                        />
                    ))}
                </div>
            ))}
        </>
    );
}

export default Board;