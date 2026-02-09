import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, FlatList, StatusBar } from 'react-native';
import { styles } from '../styles/styles';

export default function SelectionScreen({ homeTeam, awayTeam, changeHomeTeam, changeAwayTeam, startGame }) {
  const renderPlayer = ({ item }) => (
    <View style={styles.playerItem}>
      <Text style={styles.playerName}>{item.name} - {item.position}</Text>
      <Text style={styles.playerNumber}>#{item.number}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      <View style={styles.safeArea}>
        <View style={styles.selectionScreen}>
          <Text style={styles.title}>🏀 NBA JAM 90's 🏀</Text>
          
          <View style={styles.teamsContainer}>
            <View style={[styles.teamSection, styles.teamSectionHome]}>
              <Text style={[styles.teamLabel, styles.teamLabelHome]}>LOCAL</Text>
              <View style={styles.logoContainer}>
                <Text style={styles.logo}>{homeTeam.logo}</Text>
                <Text style={styles.teamName}>{homeTeam.name}</Text>
              </View>
              <TouchableOpacity style={styles.changeButton} onPress={changeHomeTeam}>
                <Text style={styles.changeButtonText}>CAMBIAR EQUIPO</Text>
              </TouchableOpacity>
              <Text style={styles.playersTitle}>QUINTETO INICIAL:</Text>
              <FlatList
                data={homeTeam.players}
                renderItem={renderPlayer}
                keyExtractor={(item) => item.id.toString()}
                style={styles.playersList}
              />
            </View>

            <View style={[styles.teamSection, styles.teamSectionAway]}>
              <Text style={[styles.teamLabel, styles.teamLabelAway]}>VISITANTE</Text>
              <View style={styles.logoContainer}>
                <Text style={styles.logo}>{awayTeam.logo}</Text>
                <Text style={styles.teamName}>{awayTeam.name}</Text>
              </View>
              <TouchableOpacity style={styles.changeButton} onPress={changeAwayTeam}>
                <Text style={styles.changeButtonText}>CAMBIAR EQUIPO</Text>
              </TouchableOpacity>
              <Text style={styles.playersTitle}>QUINTETO INICIAL:</Text>
              <FlatList
                data={awayTeam.players}
                renderItem={renderPlayer}
                keyExtractor={(item) => item.id.toString()}
                style={styles.playersList}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.startButton} onPress={startGame}>
            <Text style={styles.startButtonText}>START GAME!</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}