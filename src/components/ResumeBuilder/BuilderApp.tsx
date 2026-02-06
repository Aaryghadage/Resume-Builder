import { EditorPanel } from './EditorPanel';
import { PreviewPanel } from './PreviewPanel';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { useResumeStore } from '@/store/resumeStore';

export const BuilderApp = () => {
    const reset = useResumeStore((state) => state.reset);

    // Function to handle export will be passed to PreviewPanel or triggered here
    const handleReset = () => {
        if (confirm("Are you sure you want to clear all data?")) {
            reset();
        }
    };

    return (
        <div className="flex flex-col h-screen overflow-hidden">
            {/* Top Bar */}
            <header className="h-16 border-b border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-between px-6 z-20">
                <a href="/" className="font-orbitron font-bold text-2xl text-cyan-500 neon-text">
                    RESUME FORGE
                </a>
                <div className="flex gap-4">
                    <Button variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-950/30" onClick={handleReset}>
                        <RefreshCw className="mr-2 h-4 w-4" /> Reset
                    </Button>
                    {/* Export trigger is inside PreviewPanel for html2pdf, or we can use a portal/ref approach. 
              For simplicity, we'll keep the button in the PreviewPanel or passed down. 
          */}
                </div>
            </header>

            {/* Main Content */}
            <div className="flex flex-1 overflow-hidden">
                {/* Left: Editor */}
                <div className="w-1/2 md:w-5/12 lg:w-1/3 border-r border-white/10 bg-black/50 overflow-y-auto custom-scrollbar">
                    <EditorPanel />
                </div>

                {/* Right: Preview */}
                <div className="flex-1 bg-[#1a1a1a] overflow-y-auto p-8 flex justify-center items-start custom-scrollbar relative">
                    <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[url('/grid.svg')]"></div>
                    <PreviewPanel />
                </div>
            </div>
        </div>
    );
};
