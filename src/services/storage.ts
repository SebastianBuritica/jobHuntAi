import AsyncStorage from '@react-native-async-storage/async-storage';
import { CV } from '../types/cv.types';
import { Job } from '../types/job.types';
import { Application } from '../types/application.types';

const KEYS = {
  CVS: '@cvs',
  JOBS: '@jobs',
  APPLICATIONS: '@applications',
};

// CV Storage
export const saveCVs = async (cvs: CV[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.CVS, JSON.stringify(cvs));
  } catch (error) {
    console.error('Error saving CVs:', error);
    throw error;
  }
};

export const getCVs = async (): Promise<CV[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.CVS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading CVs:', error);
    return [];
  }
};

export const saveCV = async (cv: CV): Promise<void> => {
  const cvs = await getCVs();
  const index = cvs.findIndex(c => c.id === cv.id);
  if (index >= 0) {
    cvs[index] = cv;
  } else {
    cvs.push(cv);
  }
  await saveCVs(cvs);
};

export const deleteCV = async (id: string): Promise<void> => {
  const cvs = await getCVs();
  const filtered = cvs.filter(cv => cv.id !== id);
  await saveCVs(filtered);
};

// Job Storage
export const saveJobs = async (jobs: Job[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.JOBS, JSON.stringify(jobs));
  } catch (error) {
    console.error('Error saving jobs:', error);
    throw error;
  }
};

export const getJobs = async (): Promise<Job[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.JOBS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading jobs:', error);
    return [];
  }
};

export const saveJob = async (job: Job): Promise<void> => {
  const jobs = await getJobs();
  const index = jobs.findIndex(j => j.id === job.id);
  if (index >= 0) {
    jobs[index] = job;
  } else {
    jobs.push(job);
  }
  await saveJobs(jobs);
};

export const deleteJob = async (id: string): Promise<void> => {
  const jobs = await getJobs();
  const filtered = jobs.filter(job => job.id !== id);
  await saveJobs(filtered);
};

// Application Storage
export const saveApplications = async (applications: Application[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.APPLICATIONS, JSON.stringify(applications));
  } catch (error) {
    console.error('Error saving applications:', error);
    throw error;
  }
};

export const getApplications = async (): Promise<Application[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.APPLICATIONS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading applications:', error);
    return [];
  }
};

export const saveApplication = async (application: Application): Promise<void> => {
  const applications = await getApplications();
  const index = applications.findIndex(a => a.id === application.id);
  if (index >= 0) {
    applications[index] = application;
  } else {
    applications.push(application);
  }
  await saveApplications(applications);
};

export const deleteApplication = async (id: string): Promise<void> => {
  const applications = await getApplications();
  const filtered = applications.filter(app => app.id !== id);
  await saveApplications(filtered);
};
