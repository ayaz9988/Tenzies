import { useEffect, useRef, useState } from 'react';
import './App.css'
import Die from './component/Die'
import { nanoid } from 'nanoid';
import ReactConfetti from 'react-confetti';

function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());
  const focusElement = useRef(null);
  let gameWon =
    dice.every(val => val.value === dice[0].value) &&
    dice.every(val => val.isHeld);

  useEffect(() => {
    if (focusElement.current !== null && gameWon)
      //@ts-ignore
      focusElement.current.focus()
  }, [gameWon])

  function generateAllNewDice() {
    // const newDices = [];
    // for (let i = 1; i <= 10; i++) {
    //   newDices.push(Math.ceil(Math.random() * 6));
    // }
    // return newDices;
    return new Array(10)
      .fill(0)
      .map(() => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid(),
      }));
  }

  function handleRollingDice() {
    if (gameWon) setDice(generateAllNewDice())
    setDice(pervDice => pervDice.map(die => (
      !die.isHeld ? { ...die, value: Math.ceil(Math.random() * 6) } : die
    )));
  }

  function hold(id: any) {
    setDice(pervDice => pervDice.map(die => (
      die.id === id ? { ...die, isHeld: !die.isHeld } : die
    )));
  }

  const dieElement = dice.map((die) => (
    <Die
      key={die.id}
      value={die.value}
      isHeld={die.isHeld}
      hold={() => hold(die.id)}
    />
  ));


  return (
    <main>
      {gameWon && <ReactConfetti />}
      <div aria-live='polite' className='sr-only'>
        {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>

      <div className='grid-container'>
        {dieElement}
      </div>
      <button ref={focusElement} className='roll-dice' onClick={handleRollingDice}>{gameWon ? "New Game" : "Roll"}</button>
    </main>
  )
}

export default App
