import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  
  const reportData = {
    week: {
      testsCompleted: 5,
      averageScore: 78,
      timeSpent: '12h 30m',
      improvement: '+5%',
    },
    month: {
      testsCompleted: 18,
      averageScore: 82,
      timeSpent: '45h 15m',
      improvement: '+12%',
    },
    year: {
      testsCompleted: 156,
      averageScore: 85,
      timeSpent: '320h 45m',
      improvement: '+18%',
    },
  };

  const recentReports = [
    { id: 1, title: 'Mathematics Mock Test #5', score: 85, date: '2025-01-10', type: 'math' },
    { id: 2, title: 'Physics Chapter 3 Quiz', score: 92, date: '2025-01-08', type: 'physics' },
    { id: 3, title: 'Chemistry Organic Test', score: 76, date: '2025-01-06', type: 'chemistry' },
    { id: 4, title: 'Mixed Subject Practice', score: 88, date: '2025-01-04', type: 'mixed' },
  ];

  const periods = ['week', 'month', 'year'];
  const currentData = reportData[selectedPeriod as keyof typeof reportData];

  const getSubjectColor = (type: string) => {
    switch (type) {
      case 'math': return '#2196f3';
      case 'physics': return '#4caf50';
      case 'chemistry': return '#ff9800';
      case 'mixed': return '#9c27b0';
      default: return '#666';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return '#4caf50';
    if (score >= 70) return '#ff9800';
    return '#f44336';
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Performance Reports</Text>
      
      <View style={styles.periodSelector}>
        {periods.map((period) => (
          <TouchableOpacity
            key={period}
            style={[
              styles.periodButton,
              selectedPeriod === period && styles.activePeriod
            ]}
            onPress={() => setSelectedPeriod(period)}
          >
            <Text style={[
              styles.periodText,
              selectedPeriod === period && styles.activePeriodText
            ]}>
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{currentData.testsCompleted}</Text>
          <Text style={styles.statLabel}>Tests Completed</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{currentData.averageScore}%</Text>
          <Text style={styles.statLabel}>Average Score</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{currentData.timeSpent}</Text>
          <Text style={styles.statLabel}>Time Spent</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#4caf50' }]}>{currentData.improvement}</Text>
          <Text style={styles.statLabel}>Improvement</Text>
        </View>
      </View>

      <View style={styles.chartContainer}>
        <Text style={styles.sectionTitle}>Performance Chart</Text>
        <View style={styles.chartPlaceholder}>
          <Text style={styles.chartText}>📊 Visual Chart</Text>
          <Text style={styles.chartSubtext}>Score trends over time</Text>
        </View>
      </View>

      <View style={styles.reportsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Reports</Text>
          <TouchableOpacity style={styles.uploadButton}>
            <Text style={styles.uploadButtonText}>📤 Upload</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.reportsList}>
          {recentReports.map((report) => (
            <TouchableOpacity key={report.id} style={styles.reportCard}>
              <View style={styles.reportHeader}>
                <View style={[styles.subjectIndicator, { backgroundColor: getSubjectColor(report.type) }]} />
                <View style={styles.reportInfo}>
                  <Text style={styles.reportTitle}>{report.title}</Text>
                  <Text style={styles.reportDate}>{report.date}</Text>
                </View>
                <View style={[styles.scoreBadge, { backgroundColor: getScoreColor(report.score) }]}>
                  <Text style={styles.scoreText}>{report.score}%</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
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
  periodSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 25,
    padding: 5,
    elevation: 2,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 20,
  },
  activePeriod: {
    backgroundColor: '#2196f3',
  },
  periodText: {
    color: '#666',
    fontWeight: 'bold',
  },
  activePeriodText: {
    color: 'white',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
    width: '48%',
    marginBottom: 10,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196f3',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
  chartContainer: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    elevation: 2,
  },
  chartPlaceholder: {
    height: 150,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  chartText: {
    fontSize: 24,
    marginBottom: 5,
  },
  chartSubtext: {
    fontSize: 14,
    color: '#666',
  },
  reportsSection: {
    flex: 1,
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 10,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  uploadButton: {
    backgroundColor: '#4caf50',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  uploadButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  reportsList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  reportCard: {
    marginBottom: 10,
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
  },
  subjectIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 15,
  },
  reportInfo: {
    flex: 1,
  },
  reportTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  reportDate: {
    fontSize: 12,
    color: '#666',
  },
  scoreBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  scoreText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});