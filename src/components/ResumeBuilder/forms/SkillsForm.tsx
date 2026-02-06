import React, { useState } from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Plus, X } from 'lucide-react';


export const SkillsForm = () => {
    const { skills, addSkill, updateSkill, removeSkill } = useResumeStore();
    const [newSkill, setNewSkill] = useState('');

    const handleAdd = () => {
        if (newSkill.trim()) {
            addSkill(newSkill.trim());
            setNewSkill('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleAdd();
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="space-y-4">
                <h3 className="text-lg font-rajdhani font-semibold text-green-400">Skills</h3>
                <div className="flex gap-2">
                    <Input
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Enter a skill (e.g. React, Python)"
                        className="bg-white/5 border-white/10 focus:border-green-500"
                    />
                    <Button onClick={handleAdd} className="bg-green-600 hover:bg-green-500">
                        <Plus className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            <div className="space-y-4">
                {skills.map((skill) => (
                    <div key={skill.id} className="p-3 bg-white/5 border border-white/10 rounded flex items-center gap-4 group">
                        <div className="flex-1 space-y-2">
                            <div className="flex justify-between">
                                <span className="text-sm font-medium">{skill.name}</span>
                                <span className="text-xs text-gray-400">{skill.level}%</span>
                            </div>
                            <Slider
                                value={[skill.level]}
                                max={100} step={10}
                                onValueChange={([val]) => updateSkill(skill.id, { level: val })}
                                className="py-1"
                            />
                        </div>
                        <Button
                            variant="ghost" size="icon"
                            onClick={() => removeSkill(skill.id)}
                            className="text-gray-500 hover:text-red-400"
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
};
