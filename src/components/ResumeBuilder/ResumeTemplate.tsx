import { useResumeStore } from '@/store/resumeStore';
import { Mail, Phone, MapPin, Globe, Briefcase, GraduationCap, Award } from 'lucide-react';

export const ResumeTemplate = () => {
    const { personalInfo, experience, education, skills } = useResumeStore();

    return (
        <div className="w-full h-full p-8 flex flex-col md:flex-row gap-6 font-sans bg-white text-slate-800">
            {/* Sidebar */}
            <div className="w-1/3 border-r border-slate-200 pr-6 space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 uppercase tracking-tighter leading-tight break-words">
                        {personalInfo.fullName || 'YOUR NAME'}
                    </h1>
                    <p className="text-cyan-600 font-semibold tracking-widest uppercase text-sm mt-2">
                        {personalInfo.jobTitle || 'JOB TITLE'}
                    </p>
                </div>

                <div className="space-y-3 text-sm">
                    {personalInfo.email && (
                        <div className="flex items-center gap-2 text-slate-600">
                            <Mail className="w-4 h-4 text-cyan-500" />
                            <span className="break-all">{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-2 text-slate-600">
                            <Phone className="w-4 h-4 text-cyan-500" />
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-2 text-slate-600">
                            <MapPin className="w-4 h-4 text-cyan-500" />
                            <span>{personalInfo.location}</span>
                        </div>
                    )}
                    {personalInfo.website && (
                        <div className="flex items-center gap-2 text-slate-600">
                            <Globe className="w-4 h-4 text-cyan-500" />
                            <span className="break-all">{personalInfo.website}</span>
                        </div>
                    )}
                </div>

                {/* Skills Section */}
                {skills.length > 0 && (
                    <div className="pt-6 border-t border-slate-200">
                        <h3 className="flex items-center gap-2 font-bold text-slate-900 uppercase tracking-wider mb-4">
                            <Award className="w-4 h-4 text-cyan-600" /> Skills
                        </h3>
                        <div className="space-y-3">
                            {skills.map((skill) => (
                                <div key={skill.id}>
                                    <div className="flex justify-between text-xs mb-1 font-medium">
                                        <span>{skill.name}</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-cyan-500"
                                            style={{ width: `${skill.level}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Edu Section (if short) in sidebar? No, keep it main for balance usually, but let's put it here for modern look */}
                {education.length > 0 && (
                    <div className="pt-6 border-t border-slate-200">
                        <h3 className="flex items-center gap-2 font-bold text-slate-900 uppercase tracking-wider mb-4">
                            <GraduationCap className="w-4 h-4 text-cyan-600" /> Education
                        </h3>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id} className="text-sm">
                                    <div className="font-bold text-slate-800">{edu.school}</div>
                                    <div className="text-cyan-600 font-medium">{edu.degree}</div>
                                    <div className="text-slate-400 text-xs">{edu.graduationDate}</div>
                                    {edu.description && <p className="text-slate-500 mt-1">{edu.description}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="flex-1 space-y-8">
                {personalInfo.summary && (
                    <div>
                        <h3 className="font-bold text-slate-900 uppercase tracking-wider mb-3 border-b-2 border-slate-100 pb-1 w-fit">
                            Professional Profile
                        </h3>
                        <p className="text-slate-600 leading-relaxed text-sm text-justify">
                            {personalInfo.summary}
                        </p>
                    </div>
                )}

                {experience.length > 0 && (
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-slate-900 uppercase tracking-wider mb-6 border-b-2 border-slate-100 pb-2">
                            <Briefcase className="w-5 h-5 text-cyan-600" /> Experience
                        </h3>
                        <div className="space-y-6">
                            {experience.map((exp) => (
                                <div key={exp.id} className="relative pl-4 border-l-2 border-slate-200">
                                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-500 border border-white ring-2 ring-cyan-100"></div>
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                                        <h4 className="font-bold text-lg text-slate-800">{exp.role}</h4>
                                        <span className="text-xs font-semibold bg-slate-100 px-2 py-1 rounded text-slate-600 whitespace-nowrap">
                                            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                        </span>
                                    </div>
                                    <div className="text-cyan-700 font-medium mb-2">{exp.company}</div>
                                    <p className="text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
