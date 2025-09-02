import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const BookFormScreen = ({ navigation }) => {
  const [book, setBook] = useState('');
  const [authors, setAuthors] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [genre, setGenre] = useState('');
  const [dateAdded, setDateAdded] = useState('');

  const handleSubmit = () => {
    if (!book || !authors || !isbn || !publishedDate || !genre || !dateAdded) {
      Alert.alert('Incomplete Form', 'Please fill in all the fields.');
      return;
    }
    navigation.navigate('Confirmation', { book, authors, isbn, publishedDate, genre, dateAdded });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Book Submission Form</Text>
      <TextInput
        style={styles.input}
        placeholder="Book Title"
        value={book}
        onChangeText={setBook}
      />
      <TextInput
        style={styles.input}
        placeholder="Author(s)"
        value={authors}
        onChangeText={setAuthors}
      />
      <TextInput
        style={styles.input}
        placeholder="ISBN"
        value={isbn}
        onChangeText={setIsbn}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Published Date (YYYY-MM-DD)"
        value={publishedDate}
        onChangeText={setPublishedDate}
      />
      <TextInput
        style={styles.input}
        placeholder="Genre"
        value={genre}
        onChangeText={setGenre}
      />
      <TextInput
        style={styles.input}
        placeholder="Date Added (YYYY-MM-DD)"
        value={dateAdded}
        onChangeText={setDateAdded}
      />
      <Button title="Submit" onPress={handleSubmit} />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    width: '100%',
    height: 45,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});

export default BookFormScreen;