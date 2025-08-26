import type { JSX } from "react";
import NewGameButton from "./NewGameButton";

type ModalProps = {
    isGameOver: boolean
    isGameWon: boolean
    isGameLost: boolean
    currentWord: string
    startNewGame: () => void
}

export default function Modal({ isGameOver, isGameWon, isGameLost, currentWord, startNewGame }: ModalProps): false | JSX.Element {
    return (
        isGameOver &&
        <div
            className="modal"
            aria-live="polite"
            role="status">
            <div>
                {isGameWon && (
                    <>
                        <h2>You win!</h2>
                        <p>Slay! 🎉</p>
                    </>
                )}

                {isGameLost && (
                    <>
                        <h2>Game over!</h2>
                        <p>You are cooked! 😭</p>
                    </>
                )}
                <p>The correct word was <span>{currentWord}</span></p>
            </div>
            <NewGameButton startNewGame={startNewGame} />
        </div>
    )
}