import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PersonalInfoForm } from './forms/PersonalInfoForm';
import { ExperienceForm } from './forms/ExperienceForm';
import { EducationForm } from './forms/EducationForm';
import { SkillsForm } from './forms/SkillsForm';
import { User, Briefcase, GraduationCap, Zap } from 'lucide-react';

export const EditorPanel = () => {
    return (
        <div className="p-6 space-y-6">
            <div className="mb-6">
                <h2 className="text-xl font-orbitron font-bold text-white mb-2">Editor Console</h2>
                <p className="text-sm text-gray-400 font-rajdhani">Input your data to generate the profile.</p>
            </div>

            <Tabs defaultValue="personal" className="w-full">
                <TabsList className="grid w-full grid-cols-4 bg-white/5 border border-white/10">
                    <TabsTrigger value="personal" className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400 font-rajdhani">
                        <User className="w-4 h-4 md:mr-2" /> <span className="hidden md:inline">Personal</span>
                    </TabsTrigger>
                    <TabsTrigger value="experience" className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400 font-rajdhani">
                        <Briefcase className="w-4 h-4 md:mr-2" /> <span className="hidden md:inline">Expr.</span>
                    </TabsTrigger>
                    <TabsTrigger value="education" className="data-[state=active]:bg-pink-500/20 data-[state=active]:text-pink-400 font-rajdhani">
                        <GraduationCap className="w-4 h-4 md:mr-2" /> <span className="hidden md:inline">Edu.</span>
                    </TabsTrigger>
                    <TabsTrigger value="skills" className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400 font-rajdhani">
                        <Zap className="w-4 h-4 md:mr-2" /> <span className="hidden md:inline">Skills</span>
                    </TabsTrigger>
                </TabsList>

                <div className="mt-6 space-y-6">
                    <TabsContent value="personal">
                        <PersonalInfoForm />
                    </TabsContent>
                    <TabsContent value="experience">
                        <ExperienceForm />
                    </TabsContent>
                    <TabsContent value="education">
                        <EducationForm />
                    </TabsContent>
                    <TabsContent value="skills">
                        <SkillsForm />
                    </TabsContent>
                </div>
            </Tabs>
        </div>
    );
};
