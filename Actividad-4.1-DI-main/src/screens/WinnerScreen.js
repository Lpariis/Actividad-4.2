import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { styles } from '../styles/styles';

export default function WinnerScreen({ homeTeam, awayTeam, homeScore, awayScore, newGame }) {
  const isTie = homeScore === awayScore;
  const winner = homeScore > awayScore ? homeTeam : awayTeam;
  const winnerScore = homeScore > awayScore ? homeScore : awayScore;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      <View style={styles.safeArea}>
        <View style={styles.winnerScreen}>
          {isTie ? (
            <View style={styles.winnerContainer}>
              <Text style={styles.tieTitle}>¡EMPATE!</Text>
              <View style={styles.tieLogosContainer}>
                <View>
                  <Text style={styles.tieLogo}>{homeTeam.logo}</Text>
                  <Text style={styles.tieTeamName}>{homeTeam.name}</Text>
                </View>
                <View>
                  <Text style={styles.tieLogo}>{awayTeam.logo}</Text>
                  <Text style={styles.tieTeamName}>{awayTeam.name}</Text>
                </View>
              </View>
              <Text style={styles.tieScore}>{homeScore} - {awayScore}</Text>
            </View>
          ) : (
            <View style={styles.winnerContainer}>
              <Text style={styles.winnerTitle}>¡GANADOR!</Text>
              <Text style={styles.winnerLogo}>{winner.logo}</Text>
              <Text style={styles.winnerTeamName}>{winner.name}</Text>
              <Text style={styles.winnerScore}>{winnerScore} PUNTOS</Text>
            </View>
          )}

          <TouchableOpacity style={styles.newGameButton} onPress={newGame}>
            <Text style={styles.newGameButtonText}>NUEVO JUEGO</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}