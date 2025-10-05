import { CV } from '../types/cv.types';
import { Job } from '../types/job.types';
import { MatchResult } from '../types/match.types';

export const matchCVToJob = (cv: CV, job: Job): MatchResult => {
  const cvSkills = cv.parsedData.skills.map(s => s.toLowerCase());
  const jobSkills = job.skills.map(s => s.toLowerCase());

  // Find matched skills
  const matchedSkills = cvSkills.filter(skill =>
    jobSkills.some(jobSkill =>
      jobSkill.includes(skill) || skill.includes(jobSkill)
    )
  );

  // Find missing skills
  const missingSkills = jobSkills.filter(skill =>
    !cvSkills.some(cvSkill =>
      cvSkill.includes(skill) || skill.includes(cvSkill)
    )
  );

  // Calculate match score
  const score = jobSkills.length > 0
    ? Math.round((matchedSkills.length / jobSkills.length) * 100)
    : 0;

  // Generate suggestions
  const suggestions = generateSuggestions(matchedSkills, missingSkills, score);

  // Identify strengths
  const strengths = matchedSkills.slice(0, 5);

  return {
    score,
    matchedSkills,
    missingSkills,
    suggestions,
    strengths,
  };
};

const generateSuggestions = (
  matched: string[],
  missing: string[],
  score: number
): string[] => {
  const suggestions: string[] = [];

  if (score >= 80) {
    suggestions.push('Excellent match! Highlight your relevant experience prominently.');
  } else if (score >= 60) {
    suggestions.push('Good match. Emphasize transferable skills in your application.');
  } else if (score >= 40) {
    suggestions.push('Moderate match. Consider how your experience relates to requirements.');
  } else {
    suggestions.push('Lower match. Focus on highlighting any relevant experience.');
  }

  if (missing.length > 0 && missing.length <= 3) {
    suggestions.push(`Consider learning: ${missing.slice(0, 3).join(', ')}`);
  }

  if (matched.length > 0) {
    suggestions.push(`Emphasize these skills: ${matched.slice(0, 3).join(', ')}`);
  }

  return suggestions;
};

export const extractSkillsFromJobDescription = (description: string): string[] => {
  const commonSkills = [
    'javascript', 'typescript', 'react', 'react native', 'node.js', 'python',
    'java', 'c++', 'sql', 'mongodb', 'postgresql', 'git', 'docker',
    'kubernetes', 'aws', 'azure', 'gcp', 'html', 'css', 'sass',
    'redux', 'graphql', 'rest api', 'agile', 'scrum', 'ci/cd',
    'tensorflow', 'pytorch', 'machine learning', 'data analysis',
    'leadership', 'project management', 'communication', 'teamwork'
  ];

  const lowerText = description.toLowerCase();
  const foundSkills = commonSkills.filter(skill =>
    lowerText.includes(skill.toLowerCase())
  );

  return [...new Set(foundSkills)];
};
