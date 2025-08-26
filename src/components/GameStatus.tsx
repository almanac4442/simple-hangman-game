import clsx from "clsx"
import { getFarewellText } from "../utils";
import type { JSX } from "react";

type GameStatusProps = {
    isGameOver: boolean,
    isLastGuessIncorrect: boolean,
}

export default function GameStatus({
    isGameOver,
    isLastGuessIncorrect,
}: GameStatusProps
): JSX.Element {
    const gameStatusClass: string = clsx("game-status", {
        farewell: !isGameOver && isLastGuessIncorrect
    })

    return (
        <section
            aria-live="polite"
            role="status"
            className={gameStatusClass}
        >
            {!isGameOver && isLastGuessIncorrect && (
                <p className="farewell-message">
                    {getFarewellText()}
                </p>
            )
            }
        </section>
    )
}