import React, { useState } from 'react';
import { View, Text, Image, Button, StyleSheet, SafeAreaView } from 'react-native';

export default function App() {
  const [isStoryVisible, setIsStoryVisible] = useState(false);
  const [views, setViews] = useState(0);
  const [hasBeenViewed, setHasBeenViewed] = useState(false);

  const openStory = () => {
    setIsStoryVisible(true);
    setViews(prev => prev + 1);
    setHasBeenViewed(true);
  };

  const closeStory = () => {
    setIsStoryVisible(false);
  };

  return (
    <SafeAreaView style={[styles.container, hasBeenViewed ? styles.viewedBg : styles.normalBg]}>
      <View style={styles.header}>
        <Image
          source={require('./assets/logo.png')}
          style={styles.profilePic}
        />
        <Text style={styles.username}>OSO_LOKOTE11</Text>
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.statusText}>
          {isStoryVisible ? "Vista" : "Historia no vista"}
        </Text>
        <Text style={styles.viewsText}>Visualizaciones: {views}</Text>
      </View>

      {isStoryVisible ? (
        <View style={styles.storyContainer}>
          <Image
            source={require('./assets/azul.png')}
            style={styles.storyImage}
            resizeMode="contain"
          />
          <Text style={styles.storyText}>¡Un buen Tequila Clase Azul para celebrar! 🥃</Text>
          <View style={styles.buttonWrapper}>
            <Button title="Cerrar historia" onPress={closeStory} color="#FF3B30" />
          </View>
        </View>
      ) : (
        <View style={styles.buttonWrapper}>
          <Button title="Ver historia" onPress={openStory} color="#007AFF" />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
  },
  normalBg: {
    backgroundColor: '#f2f2f2',
  },
  viewedBg: {
    backgroundColor: '#e6f7ff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    paddingHorizontal: 20,
    width: '100%',
  },
  profilePic: {
    width: 60,
    height: 60,
    borderRadius: 0,
  },
  username: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  statsContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  statusText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  viewsText: {
    fontSize: 16,
    color: '#666',
  },
  storyContainer: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  storyImage: {
    width: '100%',
    height: 300,
    borderRadius: 10,
    marginBottom: 15,
  },
  storyText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonWrapper: {
    marginTop: 10,
    width: 200,
  }
});