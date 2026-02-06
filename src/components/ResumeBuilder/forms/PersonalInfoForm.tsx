import { useResumeStore } from '@/store/resumeStore';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const PersonalInfoForm = () => {
    const { personalInfo, setPersonalInfo } = useResumeStore();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setPersonalInfo({ [name]: value });
    };

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-gray-300">Full Name</Label>
                    <Input
                        id="fullName" name="fullName"
                        value={personalInfo.fullName} onChange={handleChange}
                        className="bg-white/5 border-white/10 text-white focus:border-cyan-500 focus:ring-cyan-500/20"
                        placeholder="John Doe"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="jobTitle" className="text-gray-300">Job Title</Label>
                    <Input
                        id="jobTitle" name="jobTitle"
                        value={personalInfo.jobTitle} onChange={handleChange}
                        className="bg-white/5 border-white/10 text-white focus:border-cyan-500 focus:ring-cyan-500/20"
                        placeholder="Software Engineer"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-300">Email</Label>
                    <Input
                        id="email" name="email" type="email"
                        value={personalInfo.email} onChange={handleChange}
                        className="bg-white/5 border-white/10 text-white focus:border-cyan-500 focus:ring-cyan-500/20"
                        placeholder="john@example.com"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-300">Phone</Label>
                    <Input
                        id="phone" name="phone"
                        value={personalInfo.phone} onChange={handleChange}
                        className="bg-white/5 border-white/10 text-white focus:border-cyan-500 focus:ring-cyan-500/20"
                        placeholder="+1 234 567 890"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="location" className="text-gray-300">Location</Label>
                <Input
                    id="location" name="location"
                    value={personalInfo.location} onChange={handleChange}
                    className="bg-white/5 border-white/10 text-white focus:border-cyan-500 focus:ring-cyan-500/20"
                    placeholder="New York, USA"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="website" className="text-gray-300">Website / Portfolio</Label>
                <Input
                    id="website" name="website"
                    value={personalInfo.website} onChange={handleChange}
                    className="bg-white/5 border-white/10 text-white focus:border-cyan-500 focus:ring-cyan-500/20"
                    placeholder="https://johndoe.com"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="summary" className="text-gray-300">Professional Summary</Label>
                <Textarea
                    id="summary" name="summary"
                    value={personalInfo.summary} onChange={handleChange}
                    className="bg-white/5 border-white/10 text-white focus:border-cyan-500 focus:ring-cyan-500/20 min-h-[120px]"
                    placeholder="Brief overview of your career..."
                />
            </div>
        </div>
    );
};
