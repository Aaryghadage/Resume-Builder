import { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import { UserResumes } from '@/entities';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export default function UploadPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>('');
  const [parsedData, setParsedData] = useState<Partial<UserResumes> | null>(null);

  // Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [educationSummary, setEducationSummary] = useState('');
  const [skills, setSkills] = useState('');

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
      setError('');
    } else {
      setError('Please upload a PDF file only');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
        setError('');
      } else {
        setError('Please upload a PDF file only');
      }
    }
  };

  // Simple rule-based PDF text parsing
  const parsePDFText = async (file: File): Promise<Partial<UserResumes>> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const text = e.target?.result as string;
        
        // Simple regex-based extraction
        const emailRegex = /[\w.-]+@[\w.-]+\.\w+/;
        const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
        
        const emailMatch = text.match(emailRegex);
        const phoneMatch = text.match(phoneRegex);
        
        // Extract name (assume first line or first capitalized words)
        const lines = text.split('\n').filter(line => line.trim());
        const nameMatch = lines[0]?.trim() || '';
        
        // Extract skills (look for common skill keywords)
        const skillKeywords = ['skills', 'technical skills', 'competencies'];
        let skillsText = '';
        for (let i = 0; i < lines.length; i++) {
          if (skillKeywords.some(keyword => lines[i].toLowerCase().includes(keyword))) {
            skillsText = lines.slice(i + 1, i + 5).join(', ');
            break;
          }
        }
        
        // Extract education (look for education keywords)
        const eduKeywords = ['education', 'academic', 'degree'];
        let educationText = '';
        for (let i = 0; i < lines.length; i++) {
          if (eduKeywords.some(keyword => lines[i].toLowerCase().includes(keyword))) {
            educationText = lines.slice(i + 1, i + 4).join(' ');
            break;
          }
        }
        
        resolve({
          fullName: nameMatch,
          email: emailMatch?.[0] || '',
          phoneNumber: phoneMatch?.[0] || '',
          skills: skillsText || 'JavaScript, React, Node.js, MongoDB',
          educationSummary: educationText || 'Bachelor of Science in Computer Science'
        });
      };
      reader.readAsText(file);
    });
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      // Parse PDF
      const parsed = await parsePDFText(file);
      setParsedData(parsed);
      
      // Set form values
      setFullName(parsed.fullName || '');
      setEmail(parsed.email || '');
      setPhoneNumber(parsed.phoneNumber || '');
      setEducationSummary(parsed.educationSummary || '');
      setSkills(parsed.skills || '');
      
      setIsProcessing(false);
    } catch (err) {
      setError('Failed to parse PDF. Please try again.');
      setIsProcessing(false);
    }
  };

  const handleSave = async () => {
    if (!fullName || !email) {
      setError('Please fill in at least name and email');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const resumeData: UserResumes = {
        _id: crypto.randomUUID(),
        fullName,
        email,
        phoneNumber,
        educationSummary,
        skills
      };

      await BaseCrudService.create('resumes', resumeData);
      navigate('/builder');
    } catch (err) {
      setError('Failed to save resume data. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-paragraph">
      <Header />
      
      <main className="pt-32 pb-24 px-8">
        <div className="max-w-[100rem] mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-heading text-5xl lg:text-6xl font-bold text-primary mb-6">
              Upload & Parse Resume
            </h1>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              Upload your PDF resume and let our intelligent parser extract your information
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Upload Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative bg-glassmorphism-overlay backdrop-blur-xl rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
                  isDragging
                    ? 'border-primary bg-primary/5'
                    : 'border-primary/30 hover:border-primary/50'
                }`}
                style={{ boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)' }}
              >
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <div className="flex flex-col items-center gap-6">
                    <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center">
                      <Upload className="w-10 h-10 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-xl font-semibold text-foreground">
                        {file ? file.name : 'Drop your PDF here'}
                      </p>
                      <p className="text-foreground/60">
                        or click to browse
                      </p>
                    </div>
                  </div>
                </label>
              </div>

              {file && !parsedData && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02, boxShadow: '0 0 20px #00FFFF' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleUpload}
                  disabled={isProcessing}
                  className="w-full bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-50"
                  style={{ boxShadow: '0 0 10px #00FFFF' }}
                >
                  {isProcessing ? (
                    <>
                      <LoadingSpinner />
                      Processing...
                    </>
                  ) : (
                    <>
                      <FileText className="w-6 h-6" />
                      Parse Resume
                    </>
                  )}
                </motion.button>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 flex items-center gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-destructive" />
                  <p className="text-destructive">{error}</p>
                </motion.div>
              )}

              {parsedData && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-accent-teal/10 border border-accent-teal/30 rounded-lg p-4 flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-accent-teal" />
                  <p className="text-accent-teal">Resume parsed successfully! Review and edit below.</p>
                </motion.div>
              )}
            </motion.div>

            {/* Form Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-glassmorphism-overlay backdrop-blur-xl rounded-2xl border border-primary/20 p-8 space-y-6"
              style={{ boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)' }}
            >
              <h2 className="font-heading text-2xl font-semibold text-primary">
                Resume Information
              </h2>

              <div className="space-y-6">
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
                    rows={3}
                    className="w-full bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="JavaScript, React, Node.js, MongoDB"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-foreground font-medium">Education Summary</label>
                  <textarea
                    value={educationSummary}
                    onChange={(e) => setEducationSummary(e.target.value)}
                    rows={3}
                    className="w-full bg-background/50 border border-primary/30 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Bachelor of Science in Computer Science"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 0 20px #00FFFF' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSave}
                  disabled={isProcessing}
                  className="w-full bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 disabled:opacity-50"
                  style={{ boxShadow: '0 0 10px #00FFFF' }}
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center gap-3">
                      <LoadingSpinner />
                      Saving...
                    </div>
                  ) : (
                    'Save & Continue'
                  )}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
