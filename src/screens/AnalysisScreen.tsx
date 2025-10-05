import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { getCVs, getJobs } from '../services/storage';
import { matchCVToJob } from '../services/jobMatcher';
import { CV } from '../types/cv.types';
import { Job } from '../types/job.types';
import { MatchResult } from '../types/match.types';

export default function AnalysisScreen() {
  const [cvs, setCvs] = useState<CV[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedCvId, setSelectedCvId] = useState('');
  const [selectedJobId, setSelectedJobId] = useState('');
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedCvId && selectedJobId) {
      performMatch();
    } else {
      setMatchResult(null);
    }
  }, [selectedCvId, selectedJobId]);

  const loadData = async () => {
    const [cvsData, jobsData] = await Promise.all([getCVs(), getJobs()]);
    setCvs(cvsData);
    setJobs(jobsData);

    if (cvsData.length > 0) setSelectedCvId(cvsData[0].id);
    if (jobsData.length > 0) setSelectedJobId(jobsData[0].id);
  };

  const performMatch = () => {
    const cv = cvs.find(c => c.id === selectedCvId);
    const job = jobs.find(j => j.id === selectedJobId);

    if (cv && job) {
      const result = matchCVToJob(cv, job);
      setMatchResult(result);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#34C759';
    if (score >= 60) return '#FF9500';
    if (score >= 40) return '#FF9500';
    return '#FF3B30';
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select CV</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedCvId}
            onValueChange={(value) => setSelectedCvId(value)}
          >
            {cvs.map((cv) => (
              <Picker.Item key={cv.id} label={cv.name} value={cv.id} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Job</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedJobId}
            onValueChange={(value) => setSelectedJobId(value)}
          >
            {jobs.map((job) => (
              <Picker.Item
                key={job.id}
                label={`${job.title} - ${job.company}`}
                value={job.id}
              />
            ))}
          </Picker>
        </View>
      </View>

      {matchResult ? (
        <View>
          <View style={[styles.scoreCard, { borderColor: getScoreColor(matchResult.score) }]}>
            <Text style={styles.scoreLabel}>Match Score</Text>
            <Text style={[styles.scoreValue, { color: getScoreColor(matchResult.score) }]}>
              {matchResult.score}%
            </Text>
          </View>

          {matchResult.matchedSkills.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Matched Skills ({matchResult.matchedSkills.length})</Text>
              <View style={styles.skillsList}>
                {matchResult.matchedSkills.map((skill, index) => (
                  <View key={index} style={[styles.skillBadge, styles.matchedSkill]}>
                    <Text style={styles.matchedSkillText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {matchResult.missingSkills.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Missing Skills ({matchResult.missingSkills.length})</Text>
              <View style={styles.skillsList}>
                {matchResult.missingSkills.map((skill, index) => (
                  <View key={index} style={[styles.skillBadge, styles.missingSkill]}>
                    <Text style={styles.missingSkillText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {matchResult.suggestions.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Suggestions</Text>
              {matchResult.suggestions.map((suggestion, index) => (
                <View key={index} style={styles.suggestionItem}>
                  <Text style={styles.suggestionBullet}>•</Text>
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            {cvs.length === 0 || jobs.length === 0
              ? 'Add CVs and Jobs to analyze matches'
              : 'Select CV and Job to see analysis'}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  pickerContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    overflow: 'hidden',
  },
  scoreCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  skillsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  matchedSkill: {
    backgroundColor: '#E8F5E9',
  },
  matchedSkillText: {
    color: '#2E7D32',
    fontSize: 14,
  },
  missingSkill: {
    backgroundColor: '#FFEBEE',
  },
  missingSkillText: {
    color: '#C62828',
    fontSize: 14,
  },
  suggestionItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  suggestionBullet: {
    fontSize: 16,
    color: '#007AFF',
    marginRight: 8,
  },
  suggestionText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
