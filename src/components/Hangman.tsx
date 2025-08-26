import type { JSX } from "react"
import hangman0 from "../assets/hangman-0.svg"
import hangman1 from "../assets/hangman-1.svg"
import hangman2 from "../assets/hangman-2.svg"
import hangman3 from "../assets/hangman-3.svg"
import hangman4 from "../assets/hangman-4.svg"
import hangman5 from "../assets/hangman-5.svg"
import hangman6 from "../assets/hangman-6.svg"

type HangmanProps = {
    wrongGuessCount: number
}

const hangman = [hangman0, hangman1, hangman2, hangman3, hangman4, hangman5, hangman6]

export default function Hangman({ wrongGuessCount }: HangmanProps): JSX.Element {
    return <section className="hangman"><img src={hangman[wrongGuessCount]} alt="" /></section>
}