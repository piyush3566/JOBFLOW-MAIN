import { useResume } from "@/context/ResumeContext";
import { Briefcase } from "lucide-react";
import { DateRangeField, EntryList, TextAreaField, TextField } from "./fields";

const ExperienceStep = () => {
  const { data, addExperience, removeExperience, updateExperience } = useResume();

  return (
    <EntryList
      title="Work experience"
      description="Start with your most recent job. Internships and volunteering count too."
      icon={Briefcase}
      noun="job"
      items={data.experience}
      getName={(exp) => exp.role || exp.company}
      onAdd={(id) => addExperience({ id, company: "", role: "", startDate: "", endDate: "", description: "" })}
      onRemove={removeExperience}
    >
      {(exp) => (
        <>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <TextField label="Job title" value={exp.role} onChange={(role) => updateExperience(exp.id, { role })} placeholder="Front-end Developer" />
            <TextField label="Company" value={exp.company} onChange={(company) => updateExperience(exp.id, { company })} placeholder="Northwind Studio" />
          </div>
          <DateRangeField start={exp.startDate} end={exp.endDate} ongoingLabel="I still work here" onChange={(dates) => updateExperience(exp.id, dates)} />
          <TextAreaField
            label="What you did"
            value={exp.description}
            onChange={(description) => updateExperience(exp.id, { description })}
            placeholder={"e.g. made 12 web pages for clients\nhelped fix bugs"}
            hint="One thing per line, with real numbers if you have them. Rough notes are fine, AI can tidy them up."
          />
        </>
      )}
    </EntryList>
  );
};

export default ExperienceStep;
