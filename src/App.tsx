import { useState } from "react"
import { getRandomWord } from "./utils"

import ConfettiContainer from "./components/ConfettiContainer"
import Header from './components/Header'
import GameStatus from "./components/GameStatus";
import WordLetters from "./components/WordLetters";
import AriaLiveStatus from "./components/AriaLiveStatus";
import Keyboard from "./components/Keyboard";
import Hangman from "./components/Hangman"
import Modal from "./components/Modal";

export default function AssemblyEndgame() {
  // State values
  const [currentWord, setCurrentWord] = useState<string>((): string => getRandomWord())
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])


  // Derived values
  const numGuessesLeft: number = 6
  const wrongGuessCount: number =
    guessedLetters.filter((letter: string): boolean => !currentWord.includes(letter)).length
  const isGameWon: boolean =
    currentWord.split("").every((letter: string): boolean => guessedLetters.includes(letter))
  const isGameLost: boolean = wrongGuessCount >= numGuessesLeft
  const isGameOver: boolean = isGameWon || isGameLost
  const lastGuessedLetter: string = guessedLetters[guessedLetters.length - 1]
  const isLastGuessIncorrect: boolean = !!(lastGuessedLetter && !currentWord.includes(lastGuessedLetter))

  // Static values
  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  function addGuessedLetter(letter: string): void {
    setGuessedLetters((prevLetters: string[]): string[] =>
      prevLetters.includes(letter) ?
        prevLetters :
        [...prevLetters, letter]
    )
  }

  function startNewGame(): void {
    setCurrentWord(getRandomWord())
    setGuessedLetters([])
  }

  return (
    <>
      <ConfettiContainer
        isGameWon={isGameWon}
      />
      <main>
        <div className="hangman-box">
          <Hangman wrongGuessCount={wrongGuessCount} />
          <Header />
        </div>
        <div className="game-box">
          <GameStatus
            isGameOver={isGameOver}
            isLastGuessIncorrect={isLastGuessIncorrect}
          />
          <WordLetters
            currentWord={currentWord}
            guessedLetters={guessedLetters}
            isGameLost={isGameLost}
          />
          <Keyboard
            alphabet={alphabet}
            guessedLetters={guessedLetters}
            currentWord={currentWord}
            isGameOver={isGameOver}
            addGuessedLetter={addGuessedLetter}
          />

        </div>
        <AriaLiveStatus
          currentWord={currentWord}
          lastGuessedLetter={lastGuessedLetter}
          guessedLetters={guessedLetters}
          numGuessesLeft={numGuessesLeft}
          wrongGuessCount={wrongGuessCount}
        />

        <Modal
          isGameOver={isGameOver}
          isGameWon={isGameWon}
          isGameLost={isGameLost}
          currentWord={currentWord}
          startNewGame={startNewGame}
        />
      </main>
    </>
  )
}
