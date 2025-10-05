import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { getCVs, getJobs, getApplications } from '../services/storage';

export default function HomeScreen({ navigation }: any) {
  const [stats, setStats] = useState({
    cvCount: 0,
    jobCount: 0,
    applicationCount: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const cvs = await getCVs();
    const jobs = await getJobs();
    const applications = await getApplications();

    setStats({
      cvCount: cvs.length,
      jobCount: jobs.length,
      applicationCount: applications.length,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Job Hunt Assistant</Text>
      <Text style={styles.subtitle}>Track your job search journey</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.cvCount}</Text>
          <Text style={styles.statLabel}>CVs</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.jobCount}</Text>
          <Text style={styles.statLabel}>Jobs</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.applicationCount}</Text>
          <Text style={styles.statLabel}>Applications</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('CV')}
        >
          <Text style={styles.actionButtonText}>Upload CV</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Jobs')}
        >
          <Text style={styles.actionButtonText}>Add Job</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Tracker')}
        >
          <Text style={styles.actionButtonText}>View Applications</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
    marginBottom: 30,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  actionsContainer: {
    gap: 15,
  },
  actionButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
