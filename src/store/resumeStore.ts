import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

export interface Experience {
    id: string;
    role: string;
    company: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
}

export interface Education {
    id: string;
    degree: string;
    school: string;
    graduationDate: string;
    description: string;
}

export interface Skill {
    id: string;
    name: string;
    level: number; // 1-100
}

export interface ResumeData {
    personalInfo: {
        fullName: string;
        email: string;
        phone: string;
        location: string;
        website: string;
        summary: string;
        jobTitle: string;
        avatar?: string;
    };
    experience: Experience[];
    education: Education[];
    skills: Skill[];
}

interface ResumeStore extends ResumeData {
    setPersonalInfo: (data: Partial<ResumeData['personalInfo']>) => void;
    addExperience: () => void;
    updateExperience: (id: string, data: Partial<Experience>) => void;
    removeExperience: (id: string) => void;
    addEducation: () => void;
    updateEducation: (id: string, data: Partial<Education>) => void;
    removeEducation: (id: string) => void;
    addSkill: (name: string) => void;
    updateSkill: (id: string, data: Partial<Skill>) => void;
    removeSkill: (id: string) => void;
    reset: () => void;
}

const initialData: ResumeData = {
    personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        location: '',
        website: '',
        summary: '',
        jobTitle: '',
    },
    experience: [],
    education: [],
    skills: [],
};

export const useResumeStore = create<ResumeStore>()(
    persist(
        (set) => ({
            ...initialData,
            setPersonalInfo: (data) =>
                set((state) => ({
                    personalInfo: { ...state.personalInfo, ...data },
                })),
            addExperience: () =>
                set((state) => ({
                    experience: [
                        ...state.experience,
                        {
                            id: uuidv4(),
                            role: '',
                            company: '',
                            startDate: '',
                            endDate: '',
                            current: false,
                            description: '',
                        },
                    ],
                })),
            updateExperience: (id, data) =>
                set((state) => ({
                    experience: state.experience.map((exp) =>
                        exp.id === id ? { ...exp, ...data } : exp
                    ),
                })),
            removeExperience: (id) =>
                set((state) => ({
                    experience: state.experience.filter((exp) => exp.id !== id),
                })),
            addEducation: () =>
                set((state) => ({
                    education: [
                        ...state.education,
                        {
                            id: uuidv4(),
                            degree: '',
                            school: '',
                            graduationDate: '',
                            description: '',
                        },
                    ],
                })),
            updateEducation: (id, data) =>
                set((state) => ({
                    education: state.education.map((edu) =>
                        edu.id === id ? { ...edu, ...data } : edu
                    ),
                })),
            removeEducation: (id) =>
                set((state) => ({
                    education: state.education.filter((edu) => edu.id !== id),
                })),
            addSkill: (name) =>
                set((state) => ({
                    skills: [...state.skills, { id: uuidv4(), name: name || 'New Skill', level: 80 }],
                })),
            updateSkill: (id, data) =>
                set((state) => ({
                    skills: state.skills.map((skill) =>
                        skill.id === id ? { ...skill, ...data } : skill
                    ),
                })),
            removeSkill: (id) =>
                set((state) => ({
                    skills: state.skills.filter((skill) => skill.id !== id),
                })),
            reset: () => set(initialData),
        }),
        {
            name: 'resume-storage',
        }
    )
);
