import { useResume } from "@/context/ResumeContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Briefcase } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ExperienceStep = () => {
  const { data, addExperience, removeExperience, updateExperience } = useResume();

  const handleAdd = () => {
    addExperience({
      id: crypto.randomUUID(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold mb-1">Work Experience</h3>
          <p className="text-sm text-muted-foreground">Add your professional experience</p>
        </div>
        <Button onClick={handleAdd} variant="outline" size="sm" className="rounded-xl gap-1.5">
          <Plus className="w-4 h-4" /> Add
        </Button>
      </div>

      <AnimatePresence mode="popLayout">
        {data.experience.map((exp) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-card p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" />
                <span className="font-medium text-sm">{exp.role || "New Experience"}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => removeExperience(exp.id)} className="text-destructive hover:text-destructive">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-sm">Company</Label>
                <Input value={exp.company} onChange={e => updateExperience(exp.id, { company: e.target.value })} placeholder="Google" className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Role</Label>
                <Input value={exp.role} onChange={e => updateExperience(exp.id, { role: e.target.value })} placeholder="Software Engineer" className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Start Date</Label>
                <Input type="month" value={exp.startDate} onChange={e => updateExperience(exp.id, { startDate: e.target.value })} className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">End Date</Label>
                <Input type="month" value={exp.endDate} onChange={e => updateExperience(exp.id, { endDate: e.target.value })} className="rounded-xl" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Description</Label>
              <Textarea value={exp.description} onChange={e => updateExperience(exp.id, { description: e.target.value })} placeholder="Key responsibilities and achievements..." className="rounded-xl min-h-[80px]" />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {data.experience.length === 0 && (
        <div className="text-center py-10 text-muted-foreground">
          <Briefcase className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No experience entries yet. Click "Add" to get started.</p>
        </div>
      )}
    </div>
  );
};

export default ExperienceStep;
