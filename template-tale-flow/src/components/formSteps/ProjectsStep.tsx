import { useResume } from "@/context/ResumeContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, FolderGit2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ProjectsStep = () => {
  const { data, addProject, removeProject, updateProject } = useResume();

  const handleAdd = () => {
    addProject({
      id: crypto.randomUUID(),
      name: "",
      techStack: "",
      description: "",
      githubLink: "",
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold mb-1">Projects</h3>
          <p className="text-sm text-muted-foreground">Showcase your best work</p>
        </div>
        <Button onClick={handleAdd} variant="outline" size="sm" className="rounded-xl gap-1.5">
          <Plus className="w-4 h-4" /> Add
        </Button>
      </div>

      <AnimatePresence mode="popLayout">
        {data.projects.map((proj) => (
          <motion.div
            key={proj.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-card p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-primary" />
                <span className="font-medium text-sm">{proj.name || "New Project"}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => removeProject(proj.id)} className="text-destructive hover:text-destructive">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-sm">Project Name</Label>
                <Input value={proj.name} onChange={e => updateProject(proj.id, { name: e.target.value })} placeholder="My Awesome Project" className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm">Tech Stack</Label>
                <Input value={proj.techStack} onChange={e => updateProject(proj.id, { techStack: e.target.value })} placeholder="React, Node.js, PostgreSQL" className="rounded-xl" />
              </div>
              <div className="md:col-span-2 space-y-1.5">
                <Label className="text-sm">GitHub Link</Label>
                <Input value={proj.githubLink} onChange={e => updateProject(proj.id, { githubLink: e.target.value })} placeholder="https://github.com/..." className="rounded-xl" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Description</Label>
              <Textarea value={proj.description} onChange={e => updateProject(proj.id, { description: e.target.value })} placeholder="What does this project do?" className="rounded-xl min-h-[80px]" />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {data.projects.length === 0 && (
        <div className="text-center py-10 text-muted-foreground">
          <FolderGit2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No projects yet. Click "Add" to showcase your work.</p>
        </div>
      )}
    </div>
  );
};

export default ProjectsStep;
