import React, { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Loader2 } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import { ResumeTemplate } from './ResumeTemplate';

export const PreviewPanel = () => {
    const resumeRef = useRef<HTMLDivElement>(null);
    const [downloading, setDownloading] = React.useState(false);

    const handleDownload = async () => {
        if (!resumeRef.current) return;
        setDownloading(true);

        const element = resumeRef.current;
        const opt = {
            margin: 0,
            filename: 'my-resume-forge.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        try {
            await html2pdf().set(opt).from(element).save();
        } catch (e) {
            console.error('Download failed', e);
            alert('Failed to generate PDF');
        } finally {
            setDownloading(false);
        }
    };

    return (
        <div className="flex flex-col items-center gap-4 w-full">
            <div className="w-full max-w-[210mm] flex justify-end">
                <Button
                    onClick={handleDownload}
                    disabled={downloading}
                    className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold font-orbitron shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all hover:scale-105"
                >
                    {downloading ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                    ) : (
                        <><Download className="mr-2 h-4 w-4" /> Download PDF</>
                    )}
                </Button>
            </div>

            {/* Resume Container (A4 Proportions) */}
            <div className="bg-white text-black w-full max-w-[210mm] min-h-[297mm] shadow-2xl relative">
                {/* We render the template here */}
                <div ref={resumeRef} className="w-full h-full">
                    <ResumeTemplate />
                </div>
            </div>
        </div>
    );
};
