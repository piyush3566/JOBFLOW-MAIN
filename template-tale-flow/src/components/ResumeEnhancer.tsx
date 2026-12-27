
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ResumePreview } from "@/components/resumeTemplates/ResumeTemplates";
import { useResume, ResumeData } from "@/context/ResumeContext";
import { enhanceResume } from "@/lib/enhanceResume";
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
        setLoading(true);
        try {
            const enhanced = await enhanceResume(data);
            setEnhancedData(enhanced);
            toast.success("Resume enhanced successfully!");
        } catch (error) {
            console.error(error);
            toast.error(error instanceof Error ? error.message : "Failed to enhance resume. Please try again.");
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
                <Button variant="outline" size="sm" aria-label="Enhance with AI" className="rounded-xl gap-1.5 gradient-primary text-primary-foreground border-0">
                    <Wand2 className="w-4 h-4" />
                    <span className="lg:hidden">AI</span>
                    <span className="hidden lg:inline">Enhance with AI</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[90vw] h-[90vh] flex flex-col p-0">
                <DialogHeader className="px-6 py-4 border-b">
                    <DialogTitle>Enhance Resume with AI</DialogTitle>
                    <DialogDescription>
                        Improves the wording of your summary and descriptions. Everything else stays as you entered it.
                    </DialogDescription>
                </DialogHeader>

                <div className="flex-1 overflow-hidden p-6 gap-6 flex flex-col">
                    {!enhancedData && !loading && (
                        <div className="flex flex-col gap-4 max-w-md mx-auto mt-10 w-full items-center text-center">
                            <div className="p-4 rounded-full bg-primary/10 text-accent-foreground mb-2">
                                <Wand2 className="w-8 h-8" />
                            </div>
                            <p className="text-muted-foreground mb-4">
                                Click below to polish your summary and descriptions using AI. Check the result before you apply it.
                            </p>
                            <Button onClick={handleEnhance} disabled={loading} className="w-full max-w-sm gradient-primary text-primary-foreground border-0">
                                <Wand2 className="w-4 h-4 mr-2" />
                                Generate Enhanced Resume
                            </Button>
                        </div>
                    )}

                    {loading && (
                        <div className="flex flex-col items-center justify-center h-full gap-4">
                            <Loader2 className="w-8 h-8 animate-spin text-accent-foreground" />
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
                                <h3 className="font-semibold text-center text-accent-foreground">Enhanced</h3>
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
