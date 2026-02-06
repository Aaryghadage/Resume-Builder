import { useResumeStore, type Experience } from '@/store/resumeStore';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from 'lucide-react';
import { Checkbox } from "@/components/ui/checkbox";

export const ExperienceForm = () => {
    const { experience, addExperience, updateExperience, removeExperience } = useResumeStore();

    const handleUpdate = (id: string, field: keyof Experience, value: any) => {
        updateExperience(id, { [field]: value });
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-rajdhani font-semibold text-purple-400">Work History</h3>
                <Button onClick={() => addExperience()} size="sm" className="bg-purple-600 hover:bg-purple-500 text-white font-orbitron">
                    <Plus className="w-4 h-4 mr-1" /> Add Job
                </Button>
            </div>

            {experience.length === 0 && (
                <div className="text-center p-8 bg-white/5 rounded-lg border border-dashed border-white/20">
                    <p className="text-gray-400 text-sm">No experience added yet.</p>
                </div>
            )}

            {experience.map((exp) => (
                <div key={exp.id} className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-4 relative group">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 text-gray-500 hover:text-red-400 hover:bg-red-950/20 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeExperience(exp.id)}
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Job Role</Label>
                            <Input
                                value={exp.role}
                                onChange={(e) => handleUpdate(exp.id, 'role', e.target.value)}
                                className="bg-black/20 border-white/10 focus:border-purple-500"
                                placeholder="Senior Developer"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Company</Label>
                            <Input
                                value={exp.company}
                                onChange={(e) => handleUpdate(exp.id, 'company', e.target.value)}
                                className="bg-black/20 border-white/10 focus:border-purple-500"
                                placeholder="Tech Corp Inc."
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Start Date</Label>
                            <Input
                                value={exp.startDate}
                                onChange={(e) => handleUpdate(exp.id, 'startDate', e.target.value)}
                                className="bg-black/20 border-white/10 focus:border-purple-500"
                                placeholder="Jan 2020"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>End Date</Label>
                            <Input
                                value={exp.endDate}
                                disabled={exp.current}
                                onChange={(e) => handleUpdate(exp.id, 'endDate', e.target.value)}
                                className="bg-black/20 border-white/10 focus:border-purple-500 disabled:opacity-50"
                                placeholder={exp.current ? "Present" : "Dec 2023"}
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id={`current-${exp.id}`}
                            checked={exp.current}
                            onCheckedChange={(checked) => handleUpdate(exp.id, 'current', checked === true)}
                            className="border-white/20 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                        />
                        <Label htmlFor={`current-${exp.id}`} className="text-sm font-normal text-gray-400">I currently work here</Label>
                    </div>

                    <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                            value={exp.description}
                            onChange={(e) => handleUpdate(exp.id, 'description', e.target.value)}
                            className="bg-black/20 border-white/10 focus:border-purple-500 min-h-[100px]"
                            placeholder="Led a team of..."
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};
