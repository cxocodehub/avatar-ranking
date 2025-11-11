import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function Maths() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const mathsTopics = [
    { id: 1, name: 'Functions', questions: 4, difficulty: 'Medium' },
    { id: 2, name: 'Calculus', questions: 1, difficulty: 'Hard' },
    { id: 3, name: 'Integration', questions: 4, difficulty: 'Hard' },
    { id: 4, name: 'Trigonometry', questions: 8, difficulty: 'Medium' },
    { id: 5, name: 'Vectors', questions: 2, difficulty: 'Medium' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mathematics Topics</Text>
      
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search topics..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      
      <ScrollView style={styles.topicsContainer}>
        {mathsTopics.map((topic) => (
          <TouchableOpacity key={topic.id} style={styles.topicCard}>
            <View style={styles.topicHeader}>
              <Text style={styles.topicName}>{topic.name}</Text>
              <Text style={styles.topicDifficulty}>{topic.difficulty}</Text>
            </View>
            <Text style={styles.topicQuestions}>{topic.questions} Questions</Text>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Start Practice</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>+ Add New Topic</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  searchContainer: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    elevation: 2,
  },
  topicsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  topicCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  topicHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  topicName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  topicDifficulty: {
    fontSize: 14,
    color: '#ff9800',
    fontWeight: 'bold',
  },
  topicQuestions: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  startButton: {
    backgroundColor: '#4caf50',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  startButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#2196f3',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});