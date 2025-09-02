import React from 'react';
import { StyleSheet, Text, View, Button, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const ConfirmationScreen = ({ route, navigation }) => {
  const { book, authors, isbn, publishedDate, genre, dateAdded } = route.params;

  return (
    <SafeAreaView style={styles.formContainer}>
      <Text style={styles.formTitle}>Submission Confirmed!</Text>
      <View style={styles.dataContainer}>
        <Text style={styles.dataLabel}>Book Title:</Text>
        <Text style={styles.dataValue}>{book}</Text>
      </View>
      <View style={styles.dataContainer}>
        <Text style={styles.dataLabel}>Author(s):</Text>
        <Text style={styles.dataValue}>{authors}</Text>
      </View>
      <View style={styles.dataContainer}>
        <Text style={styles.dataLabel}>ISBN:</Text>
        <Text style={styles.dataValue}>{isbn}</Text>
      </View>
      <View style={styles.dataContainer}>
        <Text style={styles.dataLabel}>Published Date:</Text>
        <Text style={styles.dataValue}>{publishedDate}</Text>
      </View>
      <View style={styles.dataContainer}>
        <Text style={styles.dataLabel}>Genre:</Text>
        <Text style={styles.dataValue}>{genre}</Text>
      </View>
      <View style={styles.dataContainer}>
        <Text style={styles.dataLabel}>Date Added:</Text>
        <Text style={styles.dataValue}>{dateAdded}</Text>
      </View>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  dataContainer: {
    marginBottom: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#f1f1f1',
    padding: 15,
    borderRadius: 10,
    width: '100%',
  },
  dataLabel: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#555',
  },
  dataValue: {
    fontSize: 16,
    marginTop: 4,
    color: '#000',
  },
});

export default ConfirmationScreen;