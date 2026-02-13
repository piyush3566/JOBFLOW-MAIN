import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Education {
  id: string;
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level: "Beginner" | "Intermediate" | "Expert";
}

export interface Project {
  id: string;
  name: string;
  techStack: string;
  description: string;
  githubLink: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portfolio: string;
  summary: string;
}

export interface ResumeData {
  personal: PersonalDetails;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  selectedTemplate: string;
}

interface ResumeContextType {
  data: ResumeData;
  updatePersonal: (personal: Partial<PersonalDetails>) => void;
  addEducation: (edu: Education) => void;
  removeEducation: (id: string) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  addExperience: (exp: Experience) => void;
  removeExperience: (id: string) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  addSkill: (skill: Skill) => void;
  removeSkill: (id: string) => void;
  addProject: (project: Project) => void;
  removeProject: (id: string) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  addCertification: (cert: Certification) => void;
  removeCertification: (id: string) => void;
  setTemplate: (template: string) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  setResumeData: (data: ResumeData) => void;
}

const defaultData: ResumeData = {
  personal: { fullName: "", email: "", phone: "", linkedin: "", github: "", portfolio: "", summary: "" },
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
  selectedTemplate: "modern",
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const useResume = () => {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error("useResume must be used within ResumeProvider");
  return ctx;
};

export const ResumeProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem("jobflow-resume");
    return saved ? JSON.parse(saved) : defaultData;
  });
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    localStorage.setItem("jobflow-resume", JSON.stringify(data));
  }, [data]);

  const updatePersonal = (personal: Partial<PersonalDetails>) =>
    setData(prev => ({ ...prev, personal: { ...prev.personal, ...personal } }));

  const addEducation = (edu: Education) =>
    setData(prev => ({ ...prev, education: [...prev.education, edu] }));
  const removeEducation = (id: string) =>
    setData(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) }));
  const updateEducation = (id: string, edu: Partial<Education>) =>
    setData(prev => ({ ...prev, education: prev.education.map(e => e.id === id ? { ...e, ...edu } : e) }));

  const addExperience = (exp: Experience) =>
    setData(prev => ({ ...prev, experience: [...prev.experience, exp] }));
  const removeExperience = (id: string) =>
    setData(prev => ({ ...prev, experience: prev.experience.filter(e => e.id !== id) }));
  const updateExperience = (id: string, exp: Partial<Experience>) =>
    setData(prev => ({ ...prev, experience: prev.experience.map(e => e.id === id ? { ...e, ...exp } : e) }));

  const addSkill = (skill: Skill) =>
    setData(prev => ({ ...prev, skills: [...prev.skills, skill] }));
  const removeSkill = (id: string) =>
    setData(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }));

  const addProject = (project: Project) =>
    setData(prev => ({ ...prev, projects: [...prev.projects, project] }));
  const removeProject = (id: string) =>
    setData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
  const updateProject = (id: string, project: Partial<Project>) =>
    setData(prev => ({ ...prev, projects: prev.projects.map(p => p.id === id ? { ...p, ...project } : p) }));

  const addCertification = (cert: Certification) =>
    setData(prev => ({ ...prev, certifications: [...prev.certifications, cert] }));
  const removeCertification = (id: string) =>
    setData(prev => ({ ...prev, certifications: prev.certifications.filter(c => c.id !== id) }));

  const setTemplate = (template: string) =>
    setData(prev => ({ ...prev, selectedTemplate: template }));

  const setResumeData = (newData: ResumeData) => setData(newData);

  return (
    <ResumeContext.Provider value={{
      data, updatePersonal,
      addEducation, removeEducation, updateEducation,
      addExperience, removeExperience, updateExperience,
      addSkill, removeSkill,
      addProject, removeProject, updateProject,
      addCertification, removeCertification,
      setTemplate, currentStep, setCurrentStep,
      setResumeData,
    }}>
      {children}
    </ResumeContext.Provider>
  );
};
