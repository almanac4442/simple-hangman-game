import type { JSX } from "react"

type NewGameButtonProps = {
    startNewGame: () => void
}

export default function NewGameButton({ startNewGame }: NewGameButtonProps): JSX.Element {
    return (
        <button className="new-game" onClick={startNewGame}>
            Play Again
        </button>
    )
}