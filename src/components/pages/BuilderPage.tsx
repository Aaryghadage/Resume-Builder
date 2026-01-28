import { useState, useEffect } from 'react';
import { FileText, Download, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { UserResumes, ResumeTemplates } from '@/entities';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Image } from '@/components/ui/image';

export default function BuilderPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [templates, setTemplates] = useState<ResumeTemplates[]>([]);
  const [resumes, setResumes] = useState<UserResumes[]>([]);
  
  // Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [educationSummary, setEducationSummary] = useState('');
  const [skills, setSkills] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [templatesResult, resumesResult] = await Promise.all([
        BaseCrudService.getAll<ResumeTemplates>('resumetemplates'),
        BaseCrudService.getAll<UserResumes>('resumes')
      ]);
      
      setTemplates(templatesResult.items);
      setResumes(resumesResult.items);
      
      // Load most recent resume if exists
      if (resumesResult.items.length > 0) {
        const latest = resumesResult.items[0];
        setFullName(latest.fullName || '');
        setEmail(latest.email || '');
        setPhoneNumber(latest.phoneNumber || '');
        setEducationSummary(latest.educationSummary || '');
        setSkills(latest.skills || '');
        setSelectedTemplate(latest.selectedTemplateName || '');
      }
    } catch (err) {
      console.error('Failed to load data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!fullName || !email) {
      alert('Please fill in at least name and email');
      return;
    }

    setIsSaving(true);

    try {
      const resumeData: UserResumes = {
        _id: crypto.randomUUID(),
        fullName,
        email,
        phoneNumber,
        educationSummary,
        skills,
        selectedTemplateName: selectedTemplate
      };

      await BaseCrudService.create('resumes', resumeData);
      
      // Reload data
      const resumesResult = await BaseCrudService.getAll<UserResumes>('resumes');
      setResumes(resumesResult.items);
      
      alert('Resume saved successfully!');
    } catch (err) {
      console.error('Failed to save resume:', err);
      alert('Failed to save resume. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleGenerateResume = () => {
    if (!selectedTemplate) {
      alert('Please select a template first');
      return;
    }
    setShowPreview(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-paragraph">
      <Header />
      
      <main className="pt-32 pb-24 px-8">
        <div className="max-w-[100rem] mx-auto" style={{ minHeight: '60vh' }}>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-heading text-5xl lg:text-6xl font-bold text-primary mb-6">
              Resume Builder
            </h1>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              Create your professional resume from scratch with our intuitive builder
            </p>
          </motion.div>

          {isLoading ? (
            <div className="flex justify-center items-center py-24">
              <LoadingSpinner />
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Form Section */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-2 bg-glassmorphism-overlay backdrop-blur-xl rounded-2xl border border-primary/20 p-8 space-y-8"
                style={{ boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)' }}
              >
                <h2 className="font-heading text-2xl font-semibold text-primary">
                  Personal Information
                </h2>

                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-foreground font-medium">Full Name *</label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-foreground font-medium">Email *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-foreground font-medium">Phone Number</label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-foreground font-medium">Skills</label>
                    <textarea
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      rows={4}
                      className="w-full bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                      placeholder="JavaScript, React, Node.js, MongoDB, Express.js, TypeScript"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-foreground font-medium">Education Summary</label>
                    <textarea
                      value={educationSummary}
                      onChange={(e) => setEducationSummary(e.target.value)}
                      rows={4}
                      className="w-full bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                      placeholder="Bachelor of Science in Computer Science, University Name, 2020-2024"
                    />
                  </div>

                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: '0 0 20px #00FFFF' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSave}
                      disabled={isSaving}
                      className="flex-1 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-3"
                      style={{ boxShadow: '0 0 10px #00FFFF' }}
                    >
                      {isSaving ? (
                        <>
                          <LoadingSpinner />
                          Saving...
                        </>
                      ) : (
                        <>
                          <FileText className="w-5 h-5" />
                          Save Resume
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              {/* Template Selection */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-8"
              >
                <div className="bg-glassmorphism-overlay backdrop-blur-xl rounded-2xl border border-primary/20 p-8 space-y-6"
                  style={{ boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)' }}>
                  <h2 className="font-heading text-2xl font-semibold text-primary">
                    Select Template
                  </h2>

                  <div className="space-y-4">
                    {templates.length > 0 ? (
                      templates.map((template) => (
                        <motion.div
                          key={template._id}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setSelectedTemplate(template.templateName || '')}
                          className={`cursor-pointer rounded-xl border-2 overflow-hidden transition-all duration-300 ${
                            selectedTemplate === template.templateName
                              ? 'border-primary bg-primary/5'
                              : 'border-primary/20 hover:border-primary/40'
                          }`}
                        >
                          {template.previewImage && (
                            <Image
                              src={template.previewImage}
                              alt={template.templateName || 'Template'}
                              className="w-full h-40 object-cover"
                              width={300}
                            />
                          )}
                          <div className="p-4">
                            <h3 className="font-heading font-semibold text-foreground">
                              {template.templateName}
                            </h3>
                            {template.description && (
                              <p className="text-sm text-foreground/60 mt-1">
                                {template.description}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <p className="text-foreground/60 text-center py-8">
                        No templates available
                      </p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: 'inset 0 0 20px #00FFFF' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleGenerateResume}
                    disabled={!selectedTemplate}
                    className="w-full bg-transparent text-primary border border-primary px-6 py-3 rounded-lg font-medium transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-3"
                    style={{ boxShadow: 'inset 0 0 10px #00FFFF' }}
                  >
                    <Eye className="w-5 h-5" />
                    Preview Resume
                  </motion.button>
                </div>

                {/* Saved Resumes */}
                {resumes.length > 0 && (
                  <div className="bg-glassmorphism-overlay backdrop-blur-xl rounded-2xl border border-primary/20 p-8 space-y-6"
                    style={{ boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)' }}>
                    <h2 className="font-heading text-xl font-semibold text-primary">
                      Saved Resumes
                    </h2>
                    <div className="space-y-3">
                      {resumes.slice(0, 3).map((resume) => (
                        <div
                          key={resume._id}
                          className="bg-background/50 rounded-lg p-4 border border-primary/10"
                        >
                          <p className="font-medium text-foreground">{resume.fullName}</p>
                          <p className="text-sm text-foreground/60">{resume.email}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          )}

          {/* Preview Modal */}
          {showPreview && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-8"
              onClick={() => setShowPreview(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-background rounded-2xl border border-primary/20 p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                style={{ boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)' }}
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="font-heading text-3xl font-bold text-primary">
                    Resume Preview
                  </h2>
                  <button
                    onClick={() => setShowPreview(false)}
                    className="text-foreground/60 hover:text-foreground text-2xl"
                  >
                    ×
                  </button>
                </div>

                {/* Resume Preview Content */}
                <div className="bg-white text-black p-12 rounded-lg space-y-6">
                  <div className="border-b-2 border-primary pb-6">
                    <h1 className="text-4xl font-bold text-primary mb-2">{fullName}</h1>
                    <div className="flex flex-wrap gap-4 text-sm">
                      {email && <span>{email}</span>}
                      {phoneNumber && <span>• {phoneNumber}</span>}
                    </div>
                  </div>

                  {skills && (
                    <div>
                      <h2 className="text-2xl font-bold text-primary mb-3">Skills</h2>
                      <p className="text-gray-700 leading-relaxed">{skills}</p>
                    </div>
                  )}

                  {educationSummary && (
                    <div>
                      <h2 className="text-2xl font-bold text-primary mb-3">Education</h2>
                      <p className="text-gray-700 leading-relaxed">{educationSummary}</p>
                    </div>
                  )}

                  <div className="pt-6 border-t border-gray-300">
                    <p className="text-sm text-gray-500">
                      Template: {selectedTemplate}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowPreview(false)}
                    className="flex-1 bg-transparent text-primary border border-primary px-6 py-3 rounded-lg font-medium transition-all duration-300"
                  >
                    Close
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 0 20px #00FFFF' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => window.print()}
                    className="flex-1 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-3"
                    style={{ boxShadow: '0 0 10px #00FFFF' }}
                  >
                    <Download className="w-5 h-5" />
                    Download PDF
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
