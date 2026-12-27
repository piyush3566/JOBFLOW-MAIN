
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useResume } from "@/context/ResumeContext";
import { ResumePreview } from "@/components/resumeTemplates/ResumeTemplates";
import PersonalStep from "@/components/formSteps/PersonalStep";
import EducationStep from "@/components/formSteps/EducationStep";
import ExperienceStep from "@/components/formSteps/ExperienceStep";
import SkillsStep from "@/components/formSteps/SkillsStep";
import ProjectsStep from "@/components/formSteps/ProjectsStep";
import CertificationsStep from "@/components/formSteps/CertificationsStep";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  User, GraduationCap, Briefcase, Wrench, FolderGit2, Award,
  ChevronLeft, ChevronRight, Download, Eye, FileText, ArrowLeft,
} from "lucide-react";
import { useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { ResumeEnhancer } from "@/components/ResumeEnhancer";
import { FontPicker } from "@/components/FontPicker";
import { ResumeStorage } from "@/components/ResumeStorage";
import { ThemeToggle } from "@/components/ThemeToggle";

const steps = [
  { label: "Personal", icon: User },
  { label: "Education", icon: GraduationCap },
  { label: "Experience", icon: Briefcase },
  { label: "Skills", icon: Wrench },
  { label: "Projects", icon: FolderGit2 },
  { label: "Certifications", icon: Award },
];

const stepComponents = [PersonalStep, EducationStep, ExperienceStep, SkillsStep, ProjectsStep, CertificationsStep];

const Builder = () => {
  const { data, currentStep, setCurrentStep, setFont } = useResume();
  const [showPreview, setShowPreview] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Show each step from its top, not from where the last one was scrolled to.
  useEffect(() => {
    formRef.current?.scrollTo?.(0, 0);
  }, [currentStep]);

  const StepComponent = stepComponents[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleDownload = async () => {
    if (!resumeRef.current) return;
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      html2pdf()
        .set({
          margin: 0,
          filename: `${data.personal.fullName || "resume"}.pdf`,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
        })
        .from(resumeRef.current)
        .save();
      toast({ title: "Downloading PDF", description: "Your resume is being generated." });
    } catch {
      toast({ title: "Error", description: "Could not generate PDF.", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="h-14 border-b border-border bg-card/80 backdrop-blur-xl flex items-center px-4 gap-4 sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <div className="flex items-center gap-1.5 font-display font-bold">
            <div className="w-6 h-6 rounded-md gradient-primary flex items-center justify-center">
              <FileText className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="text-sm text-foreground hidden sm:inline">JobFlow</span>
          </div>
        </Link>

        <div className="flex-1 flex items-center justify-center">
          <div className="hidden md:flex items-center gap-1">
            {steps.map((s, i) => (
              <button
                key={s.label}
                aria-label={s.label}
                title={s.label}
                onClick={() => setCurrentStep(i)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${i === currentStep
                  ? "gradient-primary text-primary-foreground"
                  : i < currentStep
                    ? "bg-primary/10 text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted"
                  }`}
              >
                <s.icon className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="rounded-xl gap-1.5 md:hidden"
            onClick={() => setShowPreview(!showPreview)}
          >
            <Eye className="w-4 h-4" /> <span className="hidden sm:inline">{showPreview ? "Edit" : "Preview"}</span>
          </Button>
          <Link to="/templates" className="hidden sm:block">
            <Button variant="outline" size="sm" className="rounded-xl gap-1.5">
              Templates
            </Button>
          </Link>
          <ResumeEnhancer />
          <ThemeToggle />
          <Button size="sm" aria-label="Download PDF" className="gradient-primary text-primary-foreground border-0 rounded-xl gap-1.5" onClick={handleDownload}>
            <Download className="w-4 h-4" /> <span className="hidden lg:inline">Download PDF</span>
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-muted">
        <motion.div className="h-full gradient-primary" animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
      </div>

      {/* Mobile step indicator */}
      <div className="md:hidden flex items-center justify-between px-4 py-2 bg-card border-b border-border">
        <Button variant="ghost" size="sm" aria-label="Previous step" disabled={currentStep === 0} onClick={() => setCurrentStep(currentStep - 1)}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <span className="text-sm font-medium">
          Step {currentStep + 1} of {steps.length}: {steps[currentStep].label}
        </span>
        <Button variant="ghost" size="sm" aria-label="Next step" disabled={currentStep === steps.length - 1} onClick={() => setCurrentStep(currentStep + 1)}>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 h-[calc(100vh-62px)]">
        {/* Form Panel */}
        <div ref={formRef} className={`${showPreview ? "hidden" : "flex"} md:flex flex-col w-full md:w-1/2 xl:w-[40%] overflow-y-auto`}>
          <div className="p-6 max-w-2xl mx-auto w-full">
            <ResumeStorage />
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <StepComponent />
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between mt-8 pt-4 border-t border-border">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(currentStep - 1)}
                disabled={currentStep === 0}
                className="rounded-xl gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </Button>
              {currentStep < steps.length - 1 ? (
                <Button onClick={() => setCurrentStep(currentStep + 1)} className="rounded-xl gap-1.5">
                  Next: {steps[currentStep + 1].label} <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button onClick={handleDownload} className="rounded-xl gap-1.5">
                  <Download className="w-4 h-4" /> Download PDF
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div className={`${showPreview ? "flex" : "hidden"} md:flex flex-col w-full md:w-1/2 xl:w-[60%] bg-muted/50 border-l border-border overflow-y-auto`}>
          <div className="flex flex-col gap-4 p-6 xl:flex-row xl:justify-center">
            <FontPicker value={data.font} onChange={setFont} sideFrom="xl" className="xl:sticky xl:top-6 xl:order-last xl:w-32 xl:shrink-0 xl:self-start" />
            <div className="mx-auto w-full min-w-0 xl:mx-0 max-w-[650px] shadow-elevated rounded-lg overflow-hidden" ref={resumeRef}>
              <ResumePreview data={data} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;
