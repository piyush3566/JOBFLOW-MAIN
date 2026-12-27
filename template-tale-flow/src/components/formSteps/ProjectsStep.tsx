import { useResume } from "@/context/ResumeContext";
import { FolderGit2 } from "lucide-react";
import { EntryList, TextAreaField, TextField } from "./fields";

const ProjectsStep = () => {
  const { data, addProject, removeProject, updateProject } = useResume();

  return (
    <EntryList
      title="Projects"
      description="Optional. Useful if you don't have much work experience yet."
      icon={FolderGit2}
      noun="project"
      items={data.projects}
      getName={(project) => project.name}
      onAdd={(id) => addProject({ id, name: "", techStack: "", description: "", githubLink: "" })}
      onRemove={removeProject}
    >
      {(project) => (
        <>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <TextField label="Project name" value={project.name} onChange={(name) => updateProject(project.id, { name })} placeholder="Trail Notes" />
            <TextField label="Tools used" value={project.techStack} onChange={(techStack) => updateProject(project.id, { techStack })} placeholder="React, TypeScript" />
          </div>
          <TextField label="Link (optional)" value={project.githubLink} onChange={(githubLink) => updateProject(project.id, { githubLink })} placeholder="https://github.com/yourname/project" />
          <TextAreaField
            label="What it does"
            value={project.description}
            onChange={(description) => updateProject(project.id, { description })}
            placeholder="e.g. hiking journal that works offline"
            hint="One or two lines. Rough notes are fine, AI can tidy them up."
          />
        </>
      )}
    </EntryList>
  );
};

export default ProjectsStep;
