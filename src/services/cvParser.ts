import * as FileSystem from 'expo-file-system';
import { ParsedCVData } from '../types/cv.types';

export const parseCV = async (uri: string): Promise<ParsedCVData> => {
  try {
    // Read file content
    const content = await FileSystem.readAsStringAsync(uri);

    // Basic text extraction and parsing
    const skills = extractSkills(content);
    const personalInfo = extractPersonalInfo(content);

    return {
      personalInfo,
      skills,
      experience: [],
      education: [],
      rawText: content,
    };
  } catch (error) {
    console.error('Error parsing CV:', error);
    throw error;
  }
};

const extractSkills = (text: string): string[] => {
  const commonSkills = [
    'javascript', 'typescript', 'react', 'react native', 'node.js', 'python',
    'java', 'c++', 'sql', 'mongodb', 'postgresql', 'git', 'docker',
    'kubernetes', 'aws', 'azure', 'gcp', 'html', 'css', 'sass',
    'redux', 'graphql', 'rest api', 'agile', 'scrum', 'ci/cd',
    'tensorflow', 'pytorch', 'machine learning', 'data analysis',
    'leadership', 'project management', 'communication', 'teamwork'
  ];

  const lowerText = text.toLowerCase();
  const foundSkills = commonSkills.filter(skill =>
    lowerText.includes(skill.toLowerCase())
  );

  return [...new Set(foundSkills)];
};

const extractPersonalInfo = (text: string) => {
  // Basic email extraction
  const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/);
  const email = emailMatch ? emailMatch[0] : '';

  // Basic phone extraction
  const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  const phone = phoneMatch ? phoneMatch[0] : '';

  // Extract first line as potential name
  const lines = text.split('\n').filter(line => line.trim());
  const name = lines[0]?.trim() || '';

  return {
    name,
    email,
    phone,
    location: '',
  };
};
