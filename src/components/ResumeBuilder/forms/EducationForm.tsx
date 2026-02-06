import { useResumeStore, type Education } from '@/store/resumeStore';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from 'lucide-react';

export const EducationForm = () => {
    const { education, addEducation, updateEducation, removeEducation } = useResumeStore();

    const handleUpdate = (id: string, field: keyof Education, value: string) => {
        updateEducation(id, { [field]: value });
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-rajdhani font-semibold text-pink-400">Education</h3>
                <Button onClick={() => addEducation()} size="sm" className="bg-pink-600 hover:bg-pink-500 text-white font-orbitron">
                    <Plus className="w-4 h-4 mr-1" /> Add Edu
                </Button>
            </div>

            {education.length === 0 && (
                <div className="text-center p-8 bg-white/5 rounded-lg border border-dashed border-white/20">
                    <p className="text-gray-400 text-sm">No education added yet.</p>
                </div>
            )}

            {education.map((edu) => (
                <div key={edu.id} className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-4 relative group">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 text-gray-500 hover:text-red-400 hover:bg-red-950/20 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeEducation(edu.id)}
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>

                    <div className="space-y-2">
                        <Label>Degree / Major</Label>
                        <Input
                            value={edu.degree}
                            onChange={(e) => handleUpdate(edu.id, 'degree', e.target.value)}
                            className="bg-black/20 border-white/10 focus:border-pink-500"
                            placeholder="BSc Computer Science"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>School / University</Label>
                            <Input
                                value={edu.school}
                                onChange={(e) => handleUpdate(edu.id, 'school', e.target.value)}
                                className="bg-black/20 border-white/10 focus:border-pink-500"
                                placeholder="University of Tech"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Graduation Date</Label>
                            <Input
                                value={edu.graduationDate}
                                onChange={(e) => handleUpdate(edu.id, 'graduationDate', e.target.value)}
                                className="bg-black/20 border-white/10 focus:border-pink-500"
                                placeholder="May 2019"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Description (Optional)</Label>
                        <Textarea
                            value={edu.description}
                            onChange={(e) => handleUpdate(edu.id, 'description', e.target.value)}
                            className="bg-black/20 border-white/10 focus:border-pink-500 min-h-[80px]"
                            placeholder="Thesis, Honors..."
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};
