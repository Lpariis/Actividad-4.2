import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { styles } from '../styles/styles.js';

export default function MatchScreen({ homeTeam, awayTeam, homeScore, awayScore, addHomePoints, addAwayPoints, endGame }) {
  const renderPlayer = (player, isHome) => (
    <View key={player.id} style={[styles.matchPlayerItem, isHome ? styles.matchPlayerItemHome : styles.matchPlayerItemAway]}>
      <View style={styles.matchPlayerInfo}>
        <Text style={styles.matchPlayerName}>{player.name} - {player.position}</Text>
        <Text style={styles.matchPlayerNumber}>#{player.number}</Text>
      </View>
      <View style={styles.matchPlayerButtons}>
        <TouchableOpacity 
          style={[styles.scoreButton, styles.scoreButton2]}
          onPress={() => isHome ? addHomePoints(2) : addAwayPoints(2)}
        >
          <Text style={styles.scoreButtonText}>+2</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.scoreButton, styles.scoreButton3]}
          onPress={() => isHome ? addHomePoints(3) : addAwayPoints(3)}
        >
          <Text style={styles.scoreButtonText}>+3</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      <View style={styles.safeArea}>
        <View style={styles.matchScreen}>
          <Text style={styles.matchTitle}>⚡ LIVE MATCH ⚡</Text>
          
          <View style={styles.matchScoreboard}>
            <View style={styles.matchScoreRow}>
              <View style={styles.matchTeamInfo}>
                <Text style={styles.matchTeamLogo}>{homeTeam.logo}</Text>
                <Text style={styles.matchTeamName} numberOfLines={2}>{homeTeam.name}</Text>
              </View>
              
              <View style={styles.matchScoreBox}>
                <Text style={styles.matchScore}>{homeScore}</Text>
              </View>
              
              <Text style={styles.matchVsText}>VS</Text>
              
              <View style={styles.matchScoreBox}>
                <Text style={styles.matchScore}>{awayScore}</Text>
              </View>
              
              <View style={styles.matchTeamInfo}>
                <Text style={styles.matchTeamLogo}>{awayTeam.logo}</Text>
                <Text style={styles.matchTeamName} numberOfLines={2}>{awayTeam.name}</Text>
              </View>
            </View>
          </View>

          <View style={styles.playersContainer}>
            <ScrollView style={styles.playerColumn}>
              <Text style={[styles.playerColumnTitle, styles.playerColumnTitleHome]}>{homeTeam.name}</Text>
              {homeTeam.players.map(player => renderPlayer(player, true))}
            </ScrollView>

            <ScrollView style={styles.playerColumn}>
              <Text style={[styles.playerColumnTitle, styles.playerColumnTitleAway]}>{awayTeam.name}</Text>
              {awayTeam.players.map(player => renderPlayer(player, false))}
            </ScrollView>
          </View>

          <TouchableOpacity style={styles.endGameButton} onPress={endGame}>
            <Text style={styles.endGameButtonText}>FIN DEL JUEGO</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}