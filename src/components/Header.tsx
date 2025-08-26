import type { JSX } from "react"

export default function Header(): JSX.Element {
    return (
        <header>
            <h1>Hangman</h1>
            <p>Guess the word within 6 attempts!</p>
        </header>
    )
}