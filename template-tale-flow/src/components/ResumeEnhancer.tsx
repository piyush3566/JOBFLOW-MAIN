
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ResumePreview } from "@/components/resumeTemplates/ResumeTemplates";
import { useResume, ResumeData } from "@/context/ResumeContext";
import { enhanceResumeWithGroq } from "@/lib/groq";
import { Loader2, Wand2, Check, X } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const ResumeEnhancer = () => {
    const { data, setResumeData } = useResume();
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [enhancedData, setEnhancedData] = useState<ResumeData | null>(null);
    const handleEnhance = async () => {
        const keyToUse = import.meta.env.VITE_GROQ_API_KEY;

        if (!keyToUse) {
            toast.error("Missing Groq API Key in environment variables.");
            return;
        }

        setLoading(true);
        try {
            const enhanced = await enhanceResumeWithGroq(data, keyToUse);
            setEnhancedData(enhanced);
            toast.success("Resume enhanced successfully!");
        } catch (error) {
            console.error(error);
            toast.error("Failed to enhance resume. Please check your API configuration.");
        } finally {
            setLoading(false);
        }
    };

    const handleApply = () => {
        if (enhancedData) {
            setResumeData(enhancedData);
            setIsOpen(false);
            setEnhancedData(null);
            toast.success("Enhanced resume applied!");
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 gradient-primary text-primary-foreground border-0">
                    <Wand2 className="w-4 h-4" />
                    Enhance with AI
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[90vw] h-[90vh] flex flex-col p-0">
                <DialogHeader className="px-6 py-4 border-b">
                    <DialogTitle>Enhance Resume with AI</DialogTitle>
                    <DialogDescription>
                        Using the Groq API to refine your resume content and fill in missing details.
                    </DialogDescription>
                </DialogHeader>

                <div className="flex-1 overflow-hidden p-6 gap-6 flex flex-col">
                    {!enhancedData && !loading && (
                        <div className="flex flex-col gap-4 max-w-md mx-auto mt-10 w-full items-center text-center">
                            <div className="p-4 rounded-full bg-primary/10 text-primary mb-2">
                                <Wand2 className="w-8 h-8" />
                            </div>
                            <p className="text-muted-foreground mb-4">
                                Click below to automatically enhance your resume using AI. We will improve your descriptions and fill in missing details.
                            </p>
                            <Button onClick={handleEnhance} disabled={loading} className="w-full max-w-sm gradient-primary text-primary-foreground border-0">
                                <Wand2 className="w-4 h-4 mr-2" />
                                Generate Enhanced Resume
                            </Button>
                        </div>
                    )}

                    {loading && (
                        <div className="flex flex-col items-center justify-center h-full gap-4">
                            <Loader2 className="w-8 h-8 animate-spin text-primary" />
                            <p className="text-muted-foreground">Enhancing your resume...</p>
                        </div>
                    )}

                    {enhancedData && (
                        <div className="flex flex-1 gap-4 overflow-hidden h-full">
                            <div className="flex-1 flex flex-col gap-2 overflow-hidden">
                                <h3 className="font-semibold text-center">Original</h3>
                                <div className="flex-1 border rounded-lg overflow-y-auto bg-muted/30 p-4 relative">
                                    <div style={{ transform: 'scale(0.65)', transformOrigin: 'top left', width: '150%' }}>
                                        <ResumePreview data={data} />
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 flex flex-col gap-2 overflow-hidden">
                                <h3 className="font-semibold text-center text-primary">Enhanced</h3>
                                <div className="flex-1 border border-primary/50 rounded-lg overflow-y-auto bg-primary/5 p-4 relative">
                                    <div style={{ transform: 'scale(0.65)', transformOrigin: 'top left', width: '150%' }}>
                                        <ResumePreview data={enhancedData} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {enhancedData && (
                    <div className="p-4 border-t flex justify-end gap-2 bg-muted/10">
                        <Button variant="outline" onClick={() => setEnhancedData(null)}>
                            <X className="w-4 h-4 mr-2" />
                            Discard
                        </Button>
                        <Button onClick={handleApply} className="gradient-primary text-primary-foreground border-0">
                            <Check className="w-4 h-4 mr-2" />
                            Apply Changes
                        </Button>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};
