import React, { useState } from 'react';
import { teams } from './src/data/teams';
import SelectionScreen from './src/screens/SelectionScreen';
import MatchScreen from './src/screens/MatchScreen';
import WinnerScreen from './src/screens/WinnerScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('selection');
  const [homeTeamIndex, setHomeTeamIndex] = useState(0);
  const [awayTeamIndex, setAwayTeamIndex] = useState(1);
  const [homeScore, setHomeScore] = useState(0);
  const [awayScore, setAwayScore] = useState(0);

  const homeTeam = teams[homeTeamIndex];
  const awayTeam = teams[awayTeamIndex];

  const changeHomeTeam = () => setHomeTeamIndex((prev) => (prev + 1) % teams.length);
  const changeAwayTeam = () => setAwayTeamIndex((prev) => (prev + 1) % teams.length);
  
  const startGame = () => {
    setHomeScore(0);
    setAwayScore(0);
    setCurrentScreen('match');
  };

  const endGame = () => setCurrentScreen('winner');
  
  const newGame = () => {
    setHomeScore(0);
    setAwayScore(0);
    setCurrentScreen('selection');
  };

  const addHomePoints = (points) => setHomeScore(homeScore + points);
  const addAwayPoints = (points) => setAwayScore(awayScore + points);

  if (currentScreen === 'selection') {
    return (
      <SelectionScreen
        homeTeam={homeTeam}
        awayTeam={awayTeam}
        changeHomeTeam={changeHomeTeam}
        changeAwayTeam={changeAwayTeam}
        startGame={startGame}
      />
    );
  }

  if (currentScreen === 'match') {
    return (
      <MatchScreen
        homeTeam={homeTeam}
        awayTeam={awayTeam}
        homeScore={homeScore}
        awayScore={awayScore}
        addHomePoints={addHomePoints}
        addAwayPoints={addAwayPoints}
        endGame={endGame}
      />
    );
  }

  return (
    <WinnerScreen
      homeTeam={homeTeam}
      awayTeam={awayTeam}
      homeScore={homeScore}
      awayScore={awayScore}
      newGame={newGame}
    />
  );
}