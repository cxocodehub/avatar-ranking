import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function Chemistry() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const chemistryTopics = [
    { id: 1, name: 'Organic Chemistry', questions: 15, completed: 8, accuracy: 85, category: 'organic' },
    { id: 2, name: 'Inorganic Chemistry', questions: 12, completed: 5, accuracy: 72, category: 'inorganic' },
    { id: 3, name: 'Physical Chemistry', questions: 18, completed: 12, accuracy: 91, category: 'physical' },
    { id: 4, name: 'Chemical Bonding', questions: 10, completed: 10, accuracy: 88, category: 'bonding' },
    { id: 5, name: 'Thermodynamics', questions: 8, completed: 3, accuracy: 67, category: 'thermo' },
  ];

  const categories = ['all', 'organic', 'inorganic', 'physical', 'bonding', 'thermo'];

  const getProgressColor = (accuracy: number) => {
    if (accuracy >= 85) return '#4caf50';
    if (accuracy >= 70) return '#ff9800';
    return '#f44336';
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Chemistry Analytics</Text>
      
      <View style={styles.analyticsHeader}>
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsNumber}>63</Text>
          <Text style={styles.analyticsLabel}>Total Questions</Text>
        </View>
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsNumber}>38</Text>
          <Text style={styles.analyticsLabel}>Completed</Text>
        </View>
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsNumber}>82%</Text>
          <Text style={styles.analyticsLabel}>Avg Accuracy</Text>
        </View>
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.activeCategory
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === category && styles.activeCategoryText
            ]}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <ScrollView style={styles.topicsContainer}>
        {chemistryTopics.map((topic) => (
          <View key={topic.id} style={styles.topicCard}>
            <View style={styles.topicHeader}>
              <Text style={styles.topicName}>{topic.name}</Text>
              <View style={[styles.accuracyBadge, { backgroundColor: getProgressColor(topic.accuracy) }]}>
                <Text style={styles.accuracyText}>{topic.accuracy}%</Text>
              </View>
            </View>
            
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { 
                      width: `${(topic.completed / topic.questions) * 100}%`,
                      backgroundColor: getProgressColor(topic.accuracy)
                    }
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>
                {topic.completed}/{topic.questions} completed
              </Text>
            </View>
            
            <View style={styles.topicActions}>
              <TouchableOpacity style={styles.continueButton}>
                <Text style={styles.continueButtonText}>Continue</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.reviewButton}>
                <Text style={styles.reviewButtonText}>Review</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
      
      <TouchableOpacity style={styles.addTopicButton}>
        <Text style={styles.addTopicButtonText}>+ Add New Topic</Text>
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
  analyticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  analyticsCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
    flex: 1,
    marginHorizontal: 5,
  },
  analyticsNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196f3',
  },
  analyticsLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoryButton: {
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    marginRight: 10,
    elevation: 2,
  },
  activeCategory: {
    backgroundColor: '#2196f3',
  },
  categoryText: {
    color: '#666',
    fontSize: 12,
    fontWeight: 'bold',
  },
  activeCategoryText: {
    color: 'white',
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
    marginBottom: 15,
  },
  topicName: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  accuracyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  accuracyText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressContainer: {
    marginBottom: 15,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 5,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
  },
  topicActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  continueButton: {
    backgroundColor: '#4caf50',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
    flex: 0.48,
    alignItems: 'center',
  },
  continueButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  reviewButton: {
    backgroundColor: '#ff9800',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
    flex: 0.48,
    alignItems: 'center',
  },
  reviewButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  addTopicButton: {
    backgroundColor: '#2196f3',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addTopicButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});