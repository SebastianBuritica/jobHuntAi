import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { getCVs, saveCV, deleteCV } from '../services/storage';
import { parseCV } from '../services/cvParser';
import { CV } from '../types/cv.types';

export default function CVScreen() {
  const [cvs, setCvs] = useState<CV[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCVs();
  }, []);

  const loadCVs = async () => {
    const data = await getCVs();
    setCvs(data);
  };

  const handleUploadCV = async () => {
    try {
      setLoading(true);
      const result = await DocumentPicker.getDocumentAsync({
        type: 'text/plain',
        copyToCacheDirectory: true,
      });

      if (result.canceled) {
        setLoading(false);
        return;
      }

      const file = result.assets[0];
      const parsedData = await parseCV(file.uri);

      const newCV: CV = {
        id: Date.now().toString(),
        name: file.name,
        uploadDate: new Date().toISOString(),
        parsedData,
      };

      await saveCV(newCV);
      await loadCVs();
      Alert.alert('Success', 'CV uploaded successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to upload CV');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCV = async (id: string) => {
    Alert.alert(
      'Delete CV',
      'Are you sure you want to delete this CV?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteCV(id);
            await loadCVs();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.uploadButton}
        onPress={handleUploadCV}
        disabled={loading}
      >
        <Text style={styles.uploadButtonText}>
          {loading ? 'Uploading...' : '+ Upload New CV'}
        </Text>
      </TouchableOpacity>

      <ScrollView style={styles.listContainer}>
        {cvs.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No CVs uploaded yet</Text>
            <Text style={styles.emptySubtext}>Upload your first CV to get started</Text>
          </View>
        ) : (
          cvs.map((cv) => (
            <View key={cv.id} style={styles.cvCard}>
              <View style={styles.cvHeader}>
                <View style={styles.cvInfo}>
                  <Text style={styles.cvName}>{cv.name}</Text>
                  <Text style={styles.cvDate}>
                    {new Date(cv.uploadDate).toLocaleDateString()}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => handleDeleteCV(cv.id)}
                  style={styles.deleteButton}
                >
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.skillsContainer}>
                <Text style={styles.skillsLabel}>Skills:</Text>
                <Text style={styles.skillsText}>
                  {cv.parsedData.skills.join(', ') || 'No skills detected'}
                </Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  uploadButton: {
    backgroundColor: '#007AFF',
    margin: 20,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  cvCard: {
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
  cvHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cvInfo: {
    flex: 1,
  },
  cvName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  cvDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  deleteButton: {
    padding: 8,
  },
  deleteButtonText: {
    color: '#FF3B30',
    fontSize: 14,
    fontWeight: '500',
  },
  skillsContainer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  skillsLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
    marginBottom: 4,
  },
  skillsText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});
