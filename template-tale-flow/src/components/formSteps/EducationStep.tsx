import { useResume, Education } from "@/context/ResumeContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const EducationStep = () => {
  const { data, addEducation, removeEducation, updateEducation } = useResume();

  const handleAdd = () => {
    addEducation({
      id: crypto.randomUUID(),
      degree: "",
      institution: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold mb-1">Education</h3>
          <p className="text-sm text-muted-foreground">Add your education background</p>
        </div>
        <Button onClick={handleAdd} variant="outline" size="sm" className="rounded-xl gap-1.5">
          <Plus className="w-4 h-4" /> Add
        </Button>
      </div>

      <AnimatePresence mode="popLayout">
        {data.education.map((edu) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-card p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-primary" />
                <span className="font-medium text-sm">{edu.degree || "New Education"}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => removeEducation(edu.id)} className="text-destructive hover:text-destructive">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-sm">Degree</Label>
                <Input value={edu.degree} onChange={e => updateEducation(edu.id, { degree: e.target.value })} placeholder="B.Sc Computer Science" className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Institution</Label>
                <Input value={edu.institution} onChange={e => updateEducation(edu.id, { institution: e.target.value })} placeholder="MIT" className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Start Date</Label>
                <Input type="month" value={edu.startDate} onChange={e => updateEducation(edu.id, { startDate: e.target.value })} className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">End Date</Label>
                <Input type="month" value={edu.endDate} onChange={e => updateEducation(edu.id, { endDate: e.target.value })} className="rounded-xl" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Description</Label>
              <Textarea value={edu.description} onChange={e => updateEducation(edu.id, { description: e.target.value })} placeholder="Relevant coursework, achievements..." className="rounded-xl min-h-[80px]" />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {data.education.length === 0 && (
        <div className="text-center py-10 text-muted-foreground">
          <GraduationCap className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No education entries yet. Click "Add" to get started.</p>
        </div>
      )}
    </div>
  );
};

export default EducationStep;
