import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useResume, type Skill } from "@/context/ResumeContext";
import { parseSkills } from "@/lib/skills";
import { TextField } from "./fields";

const levels: Skill["level"][] = ["Beginner", "Intermediate", "Expert"];

const suggestions = [
  "Communication", "Teamwork", "Problem solving", "Time management", "Microsoft Excel", "Customer service",
  "Project management", "Data analysis", "JavaScript", "Python", "SQL", "React", "Leadership", "Public speaking",
];

const SkillsStep = () => {
  const { data, addSkill, removeSkill, updateSkill } = useResume();
  const [input, setInput] = useState("");
  const names = data.skills.map((skill) => skill.name);
  const unused = parseSkills(suggestions.join(","), names).slice(0, 8);

  const add = (text: string) =>
    parseSkills(text, names).forEach((name) => addSkill({ id: crypto.randomUUID(), name, level: "Intermediate" }));

  return (
    <div className="space-y-5">
      <div>
        <h3 className="mb-1 text-lg font-semibold">Skills</h3>
        <p className="text-sm text-muted-foreground">Type or paste several at once, separated by commas.</p>
      </div>

      <form
        className="flex items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          add(input);
          setInput("");
        }}
      >
        <TextField label="Your skills" value={input} onChange={setInput} placeholder="React, Python, Teamwork" autoComplete="off" className="min-w-0 flex-1" />
        <Button type="submit" className="h-10 gap-1.5 rounded-xl"><Plus className="h-4 w-4" /> Add</Button>
      </form>

      {unused.length > 0 && (
        <div>
          <p className="mb-2 text-sm text-muted-foreground">Common skills. Add only the ones you have.</p>
          <div className="flex flex-wrap gap-2">
            {unused.map((name) => (
              <Button key={name} variant="outline" size="sm" onClick={() => add(name)} className="gap-1 rounded-full border-dashed bg-transparent font-normal">
                <Plus className="h-3.5 w-3.5" /> {name}
              </Button>
            ))}
          </div>
        </div>
      )}

      {data.skills.length > 0 && (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card">
          {data.skills.map((skill) => (
            <li key={skill.id} className="flex items-center gap-2 py-1.5 pl-4 pr-2">
              <span className="min-w-0 flex-1 break-words text-sm font-medium">{skill.name}</span>
              <select
                aria-label={`Level for ${skill.name}`}
                value={skill.level}
                onChange={(e) => updateSkill(skill.id, { level: e.target.value as Skill["level"] })}
                className="h-9 rounded-lg border-0 bg-card px-2 text-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {levels.map((level) => <option key={level}>{level}</option>)}
              </select>
              <Button variant="ghost" size="icon" aria-label={`Remove ${skill.name}`} onClick={() => removeSkill(skill.id)} className="h-9 w-9 text-muted-foreground">
                <X className="h-4 w-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SkillsStep;
