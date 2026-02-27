import { useResume } from "@/context/ResumeContext";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { ResumePreview } from "@/components/resumeTemplates/ResumeTemplates";
import { ThemeToggle } from "@/components/ThemeToggle";

const templates = [
  { id: "modern", name: "Modern", desc: "Clean indigo accents with a contemporary layout" },
  { id: "classic", name: "Classic", desc: "Traditional dark header with serif typography" },
  { id: "minimal", name: "Minimal", desc: "Ultra-clean centered header with elegant spacing" },
  { id: "executive", name: "Executive", desc: "Two-column sidebar layout with skill bars" },
  { id: "creative", name: "Creative", desc: "Gradient header with colorful accents" },
  { id: "developer", name: "Developer", desc: "Code-inspired monospace layout for devs" },
];

const TemplateSelection = () => {
  const { data, setTemplate } = useResume();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link to="/builder">
              <Button variant="ghost" size="sm" className="gap-1.5 rounded-xl">
                <ArrowLeft className="w-4 h-4" /> Back to Builder
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">Choose a Template</h1>
              <p className="text-sm text-muted-foreground">Select the design that best fits your style — {templates.length} templates available</p>
            </div>
          </div>
          <ThemeToggle />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setTemplate(t.id)}
              className={`cursor-pointer rounded-2xl border-2 transition-all overflow-hidden group ${data.selectedTemplate === t.id
                ? "border-primary shadow-elevated ring-2 ring-primary/20"
                : "border-border hover:border-primary/40 shadow-card hover:shadow-elevated"
                }`}
            >
              <div className="relative">
                {data.selectedTemplate === t.id && (
                  <div className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full gradient-primary flex items-center justify-center shadow-lg">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
                <div className="h-72 overflow-hidden bg-gray-50" style={{ transform: "scale(0.45)", transformOrigin: "top left", width: "222%", height: "600px" }}>
                  <ResumePreview data={{ ...data, selectedTemplate: t.id }} />
                </div>
              </div>
              <div className="p-4 bg-card border-t border-border/50">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{t.name}</h3>
                  {data.selectedTemplate === t.id && (
                    <span className="text-xs font-medium text-primary bg-accent px-2 py-0.5 rounded-full">Selected</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/builder">
            <Button className="gradient-primary text-primary-foreground border-0 rounded-xl px-8 h-11">
              Continue Building
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TemplateSelection;
