import { useEffect, useState } from 'react';
import './App.css';
import TenziesLayout from '../components/TenziesLayout';
import Dies from '../components/Dies';
import Winner from '../components/Winner';

function App() {
  // This function generate 10 unique random number
  const [randomDie, setRandomDie] = useState(generateAllNewDice());

  // Track count of how many times a dies rolls
  const [rollCount, setRollCount] = useState(0);

  //Generate 10 Ramdom number in array of object
  function generateAllNewDice() {
    return new Array(10).fill(0).map((item, index) => {
      return {
        value: Math.ceil(Math.random() * 6), // random number from 1 to 6
        isHeld: false,
        id: index,
      };
    });
  }

  // For onClick this function set a new series of 10 objects of Arrays
  function setNewRandomDie() {
    setRollCount((preCount) => preCount + 1);
    setRandomDie((oldDie) =>
      oldDie.map((Die) => {
        return Die.isHeld
          ? Die
          : { ...Die, value: Math.ceil(Math.random() * 6) };
      })
    );
  }

  // This function hold the ids that are clicked
  function hold(id) {
    setRandomDie((oldDie) =>
      oldDie.map((Die) => {
        return Die.id === id ? { ...Die, isHeld: !Die.isHeld } : Die;
      })
    );
    const test = gameOver();
    console.log(test);
  }

  const dieNum = randomDie.map((num) => (
    <Dies
      key={num.id}
      value={num.value}
      isHeld={num.isHeld}
      hold={hold}
      id={num.id}
    />
  ));

  // this checks for all values are true and all have same number
  function gameOver() {
    const gamewinner = randomDie.every(
      (obj) => obj.isHeld && obj.value === randomDie[0].value
    );

    if (gamewinner) {
      console.log('Working gameOver Function');
      return true;
    }
  }
  const winner = <Winner />;
  // console.log(
  //   randomDie.every((obj) => obj.isHeld && obj.value === randomDie[0].value)
  // );

  return (
    <>
      <div className="main-container">
        <h1>Tenzies</h1>
        <p>
          How to Play Tenzies: 🎲Start with dice. 🎲Roll all dice. 🎲Pick a
          number you want to keep (e.g., all 5s). 🎲Click dice to “hold” them if
          they show your number. 🎲Roll the rest until all dice show the same
          number and are held. 🎲You win when all dice are the same and held!
        </p>

        <main>
          <div className="btn-container">{dieNum}</div>
          <div className="roll">
            <button
              className="roll-btn"
              onClick={() => {
                setNewRandomDie();
              }}
            >
              Roll
            </button>
          </div>
        </main>
        <div className="scoreboard">
          <span>🎯 Rolls: {rollCount}</span>
          <span>🏆 Best Score: {}</span>
          <span>⏱️ Time: {}s</span>
        </div>
        {gameOver() ? winner : ''}
      </div>
    </>
  );
}

export default App;
