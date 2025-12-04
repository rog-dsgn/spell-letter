// React
import { useCallback, useEffect, useState } from "react";

// UI
import Suggestion from "../components/ui/Suggestion";
import ScoreUI from "../components/ui/ScoreUI";
import GuessUI from "../components/ui/GuessUI";
import Divider from "../components/ui/Divider";

// List with words
import wordList from "../data/wordList.json";

// Layout
import WordContainer from "../components/layout/WordContainer";
import InputUI from "../components/layout/Input";
import Header from "../components/layout/Header";
import WrongLettersUI from "../components/ui/WrongLettersUI";

const Game = () => {
  // Boolean to start the game only once
  const [runGame, setRunGame] = useState(true);
  // Word and Category inported from Json
  const [wordSet] = useState(wordList);

  // picked category, word and letters
  const [pickedCategory, setPickedCategory] = useState("");
  const [pickedWord, setPickedWord] = useState("");
  const [letters, setLetters] = useState([]);

  // Input letter
  const [letterInput, setLetterInput] = useState("");

  // chances and wrong letters
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [guesses, setGuesses] = useState(3);
  const [wrongLetters, setWrongLetters] = useState([]);

  // Pontuation
  const [score, setScore] = useState(0);

  // Pick a random word in a random category
  const getRandomWord = useCallback(() => {
    const categories = Object.keys(wordSet);
    const category =
      categories[Math.floor(Math.random() * Object.keys(categories).length)];

    const words = wordSet[category];
    const word = words[Math.floor(Math.random() * words.length)];

    return { word, category };
  }, [wordSet]);

  // start the game
  const startGame = useCallback(() => {
    const { word, category } = getRandomWord();

    // Create an array of letters
    let wordLetters = word.split("");
    wordLetters = wordLetters.map((l) => l.toLowerCase());

    // fill states
    setPickedCategory(category);
    setPickedWord(word);
    setLetters(wordLetters);
  }, [getRandomWord]);

  // Process Letter Input
  const verifyLetter = (letterInput) => {
    const normalizedLetter = letterInput.toLowerCase();

    // check if letter has already been utilized
    if (
      guessedLetters.includes(normalizedLetter) ||
      wrongLetters.includes(normalizedLetter)
    ) {
      return;
    }

    // push guessed letter or remove a guess
    if (letters.includes(normalizedLetter)) {
      setGuessedLetters((actualGuessedLetters) => [
        ...actualGuessedLetters,
        normalizedLetter,
      ]);
    } else {
      setWrongLetters((actualWrongLetters) => [
        ...actualWrongLetters,
        normalizedLetter,
      ]);

      // remove a guess
      setGuesses((actualGuesses) => actualGuesses - 1);
    }
  };

  const retry = () => {
    setScore(0);
    setGuesses(3);
  };

  const clearLettersStates = useCallback(() => {
    setGuessedLetters([]);
    setWrongLetters([]);
    startGame();
  }, [startGame]);

  // check guesses
  useEffect(() => {
    // reset all states
    if (guesses === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      clearLettersStates();
      retry();
    }
  }, [guesses, clearLettersStates, wrongLetters]);

  // check win
  useEffect(() => {
    // create a new array with unique letters
    const uniqueLetters = [...new Set(letters)];

    if (guessedLetters.length === uniqueLetters.length) {
      const newScore = score + 100;

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setScore(newScore);

      // restart game with new word
      clearLettersStates();
    }
  }, [guessedLetters, letters, startGame, clearLettersStates, score]);

  // start the game only once
  if (runGame) {
    setRunGame(false);
    startGame();
  }

  return (
    <div className="flex flex-col w-full items-center ">
      <Divider height={"h-4"} />
      <Header />
      <Suggestion tip={pickedCategory} />
      <Divider height={"h-4"} />

      <div className="w-full flex flex-row justify-around items-center">
        <Divider height={"h-8"} />

        <div>
          Score:
          <ScoreUI score={score} />
        </div>
        <Divider height={"h-8"} />

        <div>
          Guesses:
          <GuessUI guesses={guesses} />
        </div>
        <Divider height={"h-8"} />
      </div>
      <Divider height={"h-4"} />

      {/* <Interface score={score} guesses={guesses} /> */}
      <div className="sm:w-150 p-4 w-full flex flex-col">
        <WordContainer
          verifyLetter={verifyLetter}
          pickedWord={pickedWord}
          letters={letters}
          guessedLetters={guessedLetters}
        />
        <Divider height={"h-16"} />
        <InputUI
          letter={letterInput}
          setLetter={setLetterInput}
          verifyLetter={verifyLetter}
        />

        <Divider height={"h-2"} />
        <span>Wrong Letters</span>
        <div className="flex flex-row gap-1">
          {wrongLetters.map((letter, index) => (
            <WrongLettersUI key={index} letter={letter} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Game;
