import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function Physics() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  const physicsTests = [
    { id: 1, title: 'Mechanics Test', date: '2025-01-15', time: '10:00 AM', duration: '3 hours', status: 'scheduled' },
    { id: 2, title: 'Thermodynamics', date: '2025-01-18', time: '2:00 PM', duration: '2 hours', status: 'available' },
    { id: 3, title: 'Optics Challenge', date: '2025-01-20', time: '11:00 AM', duration: '2.5 hours', status: 'completed' },
    { id: 4, title: 'Electricity & Magnetism', date: '2025-01-22', time: '9:00 AM', duration: '3 hours', status: 'available' },
  ];

  const filters = ['all', 'available', 'scheduled', 'completed'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return '#4caf50';
      case 'scheduled': return '#ff9800';
      case 'completed': return '#2196f3';
      default: return '#666';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Physics Test Schedule</Text>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersContainer}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterButton,
              selectedFilter === filter && styles.activeFilter
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text style={[
              styles.filterText,
              selectedFilter === filter && styles.activeFilterText
            ]}>
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <ScrollView style={styles.testsContainer}>
        {physicsTests.map((test) => (
          <View key={test.id} style={styles.testCard}>
            <View style={styles.testHeader}>
              <Text style={styles.testTitle}>{test.title}</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(test.status) }]}>
                <Text style={styles.statusText}>{test.status}</Text>
              </View>
            </View>
            
            <View style={styles.testDetails}>
              <Text style={styles.testInfo}>📅 {test.date}</Text>
              <Text style={styles.testInfo}>🕐 {test.time}</Text>
              <Text style={styles.testInfo}>⏱️ {test.duration}</Text>
            </View>
            
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionButtonText}>
                {test.status === 'available' ? 'Start Test' : 
                 test.status === 'scheduled' ? 'View Details' : 'View Results'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      
      <TouchableOpacity style={styles.scheduleButton}>
        <Text style={styles.scheduleButtonText}>+ Schedule New Test</Text>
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
  filtersContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterButton: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
  },
  activeFilter: {
    backgroundColor: '#2196f3',
  },
  filterText: {
    color: '#666',
    fontWeight: 'bold',
  },
  activeFilterText: {
    color: 'white',
  },
  testsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  testCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  testHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  testTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  testDetails: {
    marginBottom: 15,
  },
  testInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  actionButton: {
    backgroundColor: '#4caf50',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
  },
  actionButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  scheduleButton: {
    backgroundColor: '#2196f3',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  scheduleButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});