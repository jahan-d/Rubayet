import React, { useState } from 'react';

const Game = () => {
    const [randomNumber, setRandomNumber] = useState(
        Math.floor(Math.random() * 10) + 1
    );
    const [guess, setGuess] = useState('');
    const [message, setMessage] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [gameOver, setGameOver] = useState(false);

    const handleGuess = () => {
        if (!guess) return;

        const userGuess = Number(guess);
        setAttempts(attempts + 1);

        if (userGuess === randomNumber) {
            setMessage('🎉 Correct! You won!');
            setGameOver(true);
        } else if (userGuess > randomNumber) {
            setMessage('📉 Too high! Try again.');
        } else {
            setMessage('📈 Too low! Try again.');
        }

        setGuess('');
    };

    const resetGame = () => {
        setRandomNumber(Math.floor(Math.random() * 10) + 1);
        setGuess('');
        setMessage('');
        setAttempts(0);
        setGameOver(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body text-center">
                    <h2 className="card-title justify-center text-2xl">
                        🎮 Guess The Number
                    </h2>

                    <p className="text-gray-600">
                        Guess a number between <b>1 and 10</b>
                    </p>

                    <input
                        type="number"
                        min="1"
                        max="10"
                        value={guess}
                        onChange={(e) => setGuess(e.target.value)}
                        disabled={gameOver}
                        className="input input-bordered w-full mt-4"
                        placeholder="Enter your guess"
                    />

                    <button
                        onClick={handleGuess}
                        disabled={gameOver}
                        className="btn btn-primary mt-4 w-full"
                    >
                        Submit Guess
                    </button>

                    {message && (
                        <p className="mt-4 font-medium">
                            {message}
                        </p>
                    )}

                    <p className="mt-2 text-sm text-gray-500">
                        Attempts: {attempts}
                    </p>

                    {gameOver && (
                        <button
                            onClick={resetGame}
                            className="btn btn-outline mt-4 w-full"
                        >
                            Play Again
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Game;
