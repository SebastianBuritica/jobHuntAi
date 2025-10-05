export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  skills: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface ParsedCVData {
  personalInfo: PersonalInfo;
  skills: string[];
  experience: Experience[];
  education: Education[];
  rawText: string;
}

export interface CV {
  id: string;
  name: string;
  uploadDate: string;
  parsedData: ParsedCVData;
}
