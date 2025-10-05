import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { getApplications, saveApplication, deleteApplication, getCVs, getJobs } from '../services/storage';
import { Application, ApplicationStatus } from '../types/application.types';
import { CV } from '../types/cv.types';
import { Job } from '../types/job.types';

export default function TrackerScreen({ navigation }: any) {
  const [applications, setApplications] = useState<Application[]>([]);
  const [cvs, setCvs] = useState<CV[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCvId, setSelectedCvId] = useState('');
  const [selectedJobId, setSelectedJobId] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [appsData, cvsData, jobsData] = await Promise.all([
      getApplications(),
      getCVs(),
      getJobs(),
    ]);
    setApplications(appsData);
    setCvs(cvsData);
    setJobs(jobsData);
  };

  const handleAddApplication = async () => {
    if (!selectedCvId || !selectedJobId) {
      Alert.alert('Error', 'Please select both CV and Job');
      return;
    }

    const newApplication: Application = {
      id: Date.now().toString(),
      jobId: selectedJobId,
      cvId: selectedCvId,
      status: 'applied',
      appliedDate: new Date().toISOString(),
      notes: '',
    };

    await saveApplication(newApplication);
    await loadData();
    setModalVisible(false);
    setSelectedCvId('');
    setSelectedJobId('');
    Alert.alert('Success', 'Application added successfully!');
  };

  const handleUpdateStatus = async (appId: string, newStatus: ApplicationStatus) => {
    const app = applications.find(a => a.id === appId);
    if (!app) return;

    const updatedApp = { ...app, status: newStatus };
    await saveApplication(updatedApp);
    await loadData();
  };

  const handleDeleteApplication = async (id: string) => {
    Alert.alert(
      'Delete Application',
      'Are you sure you want to delete this application?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteApplication(id);
            await loadData();
          },
        },
      ]
    );
  };

  const getJobById = (jobId: string) => jobs.find(j => j.id === jobId);
  const getCVById = (cvId: string) => cvs.find(c => c.id === cvId);

  const groupedApplications = {
    applied: applications.filter(a => a.status === 'applied'),
    interview: applications.filter(a => a.status === 'interview'),
    offer: applications.filter(a => a.status === 'offer'),
    rejected: applications.filter(a => a.status === 'rejected'),
  };

  const renderApplicationCard = (app: Application) => {
    const job = getJobById(app.jobId);
    const cv = getCVById(app.cvId);

    if (!job) return null;

    return (
      <View key={app.id} style={styles.appCard}>
        <View style={styles.appHeader}>
          <View style={styles.appInfo}>
            <Text style={styles.appTitle}>{job.title}</Text>
            <Text style={styles.appCompany}>{job.company}</Text>
            <Text style={styles.appDate}>
              Applied: {new Date(app.appliedDate).toLocaleDateString()}
            </Text>
            {cv && <Text style={styles.appCV}>CV: {cv.name}</Text>}
          </View>
          <TouchableOpacity
            onPress={() => handleDeleteApplication(app.id)}
            style={styles.deleteButton}
          >
            <Text style={styles.deleteButtonText}>×</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusButtons}>
          {(['applied', 'interview', 'offer', 'rejected'] as ApplicationStatus[]).map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.statusButton,
                app.status === status && styles.statusButtonActive,
              ]}
              onPress={() => handleUpdateStatus(app.id, status)}
            >
              <Text
                style={[
                  styles.statusButtonText,
                  app.status === status && styles.statusButtonTextActive,
                ]}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.addButtonText}>+ Add Application</Text>
      </TouchableOpacity>

      <ScrollView style={styles.scrollContainer}>
        {applications.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No applications yet</Text>
            <Text style={styles.emptySubtext}>Start tracking your job applications</Text>
          </View>
        ) : (
          <View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Applied ({groupedApplications.applied.length})</Text>
              {groupedApplications.applied.map(renderApplicationCard)}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Interview ({groupedApplications.interview.length})</Text>
              {groupedApplications.interview.map(renderApplicationCard)}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Offer ({groupedApplications.offer.length})</Text>
              {groupedApplications.offer.map(renderApplicationCard)}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Rejected ({groupedApplications.rejected.length})</Text>
              {groupedApplications.rejected.map(renderApplicationCard)}
            </View>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Application</Text>

            <Text style={styles.label}>Select CV:</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedCvId}
                onValueChange={(value) => setSelectedCvId(value)}
              >
                <Picker.Item label="Choose a CV..." value="" />
                {cvs.map((cv) => (
                  <Picker.Item key={cv.id} label={cv.name} value={cv.id} />
                ))}
              </Picker>
            </View>

            <Text style={styles.label}>Select Job:</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedJobId}
                onValueChange={(value) => setSelectedJobId(value)}
              >
                <Picker.Item label="Choose a Job..." value="" />
                {jobs.map((job) => (
                  <Picker.Item
                    key={job.id}
                    label={`${job.title} - ${job.company}`}
                    value={job.id}
                  />
                ))}
              </Picker>
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleAddApplication}
              >
                <Text style={styles.saveButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  addButton: {
    backgroundColor: '#007AFF',
    margin: 20,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollContainer: {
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
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  appCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  appHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  appInfo: {
    flex: 1,
  },
  appTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  appCompany: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  appDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  appCV: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 4,
  },
  deleteButton: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    fontSize: 28,
    color: '#FF3B30',
    fontWeight: '300',
  },
  statusButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
  },
  statusButtonActive: {
    backgroundColor: '#007AFF',
  },
  statusButtonText: {
    fontSize: 11,
    color: '#666',
    fontWeight: '500',
  },
  statusButtonTextActive: {
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '90%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 10,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
  },
  saveButton: {
    backgroundColor: '#007AFF',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
