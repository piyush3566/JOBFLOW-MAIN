import { useState } from "react";
import { useResume, Skill } from "@/context/ResumeContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, X, Wrench } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const levels = ["Beginner", "Intermediate", "Expert"] as const;

const levelColors: Record<string, string> = {
  Beginner: "bg-accent text-accent-foreground",
  Intermediate: "bg-primary/15 text-primary",
  Expert: "gradient-primary text-primary-foreground",
};

const SkillsStep = () => {
  const { data, addSkill, removeSkill } = useResume();
  const [name, setName] = useState("");
  const [level, setLevel] = useState<Skill["level"]>("Intermediate");

  const handleAdd = () => {
    if (!name.trim()) return;
    addSkill({ id: crypto.randomUUID(), name: name.trim(), level });
    setName("");
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold mb-1">Skills</h3>
        <p className="text-sm text-muted-foreground">Add your technical and soft skills</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAdd()}
          placeholder="e.g. React, Python, Project Management"
          className="rounded-xl flex-1"
        />
        <div className="flex gap-2">
          {levels.map(l => (
            <Button
              key={l}
              variant={level === l ? "default" : "outline"}
              size="sm"
              onClick={() => setLevel(l)}
              className={`rounded-xl text-xs ${level === l ? "gradient-primary text-primary-foreground border-0" : ""}`}
            >
              {l}
            </Button>
          ))}
        </div>
        <Button onClick={handleAdd} className="gradient-primary text-primary-foreground border-0 rounded-xl gap-1.5">
          <Plus className="w-4 h-4" /> Add
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {data.skills.map(skill => (
            <motion.span
              key={skill.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium ${levelColors[skill.level]}`}
            >
              {skill.name}
              <span className="text-xs opacity-70">· {skill.level}</span>
              <button onClick={() => removeSkill(skill.id)} className="ml-1 opacity-60 hover:opacity-100">
                <X className="w-3 h-3" />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      {data.skills.length === 0 && (
        <div className="text-center py-10 text-muted-foreground">
          <Wrench className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No skills added yet. Type a skill and press Enter or click Add.</p>
        </div>
      )}
    </div>
  );
};

export default SkillsStep;
